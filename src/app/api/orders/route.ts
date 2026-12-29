import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { buildQuote } from "@/lib/quote";
import { limited } from "@/lib/rate-limit";
const body = z.object({
  items: z.array(z.object({ productId: z.string().max(40), quantity: z.number().int().min(1).max(99) })).min(1).max(100),
  promo: z.string().trim().max(30).optional(), zoneId: z.string().max(40).optional(),
  fulfilment: z.enum(["DELIVERY", "PICKUP"]),
  name: z.string().trim().min(2).max(80), phone: z.string().trim().regex(/^\+?[0-9 ]{9,15}$/, "Enter a valid phone number"),
  email: z.string().trim().email().max(120).optional().or(z.literal("")),
  address: z.string().trim().max(200).optional(), slot: z.string().max(60), payment: z.literal("COD"), notes: z.string().trim().max(300).optional(),
}).refine((b) => b.fulfilment === "PICKUP" || (b.address && b.address.length >= 5), { path: ["address"], message: "Add your delivery address" });
class StockError extends Error {}
const err = (code: string, message: string, status: number) => NextResponse.json({ error: { code, message } }, { status });
export async function POST(req: Request) {
  if (limited(req, "orders", 8)) return err("RATE_LIMIT", "Too many attempts. Please wait a minute.", 429);
  const p = body.safeParse(await req.json().catch(() => null));
  if (!p.success) return err("VALIDATION", p.error.issues[0]?.message ?? "Check your details", 400);
  const b = p.data;
  const [slotId, date] = b.slot.split("|");
  const slot = await db.deliverySlot.findFirst({ where: { id: slotId, active: true } });
  const slotDate = slot && /^\d{4}-\d{2}-\d{2}$/.test(date ?? "") ? new Date(`${date}T${slot.startTime}:00+02:00`) : null;
  if (!slot || !slotDate || isNaN(+slotDate) || +slotDate < Date.now() || +slotDate > Date.now() + 5 * 864e5) return err("SLOT", "Please choose a time slot.", 400);
  const q = await buildQuote(b);
  if (q.lines.length === 0) return err("EMPTY", "Your basket is empty.", 400);
  if (q.adjusted) return err("STOCK", "Some items changed or ran out. Please review your basket.", 409);
  // How many of each product this order takes.
  const need = new Map<string, number>();
  for (const l of q.lines) need.set(l.productId, (need.get(l.productId) ?? 0) + l.quantity);
  try {
    const order = await db.$transaction(async (tx) => {
      // All products are handled together, so a big basket needs no more database trips than a small one.
      // Lock the products first (always in the same order), so two customers can't buy the same last item.
      const rows = await tx.$queryRaw<{ id: string; stock: number }[]>`SELECT id, stock FROM "Product" WHERE id = ANY(${[...need.keys()]}::text[]) ORDER BY id FOR UPDATE`;
      const stockOf = new Map(rows.map((r) => [r.id, r.stock]));
      const short = q.lines.find((l) => (stockOf.get(l.productId) ?? 0) < need.get(l.productId)!);
      if (short) throw new StockError(`${short.name} just ran out of stock.`);
      await tx.$executeRaw`UPDATE "Product" p SET stock = p.stock - n.qty, "updatedAt" = now() AT TIME ZONE 'utc'
        FROM unnest(${[...need.keys()]}::text[], ${[...need.values()]}::int[]) AS n(id, qty) WHERE p.id = n.id`;
      await tx.inventoryLog.createMany({ data: [...need].map(([productId, qty]) => ({ productId, delta: -qty, stockAfter: stockOf.get(productId)! - qty, reason: "Order placed" })) });
      if (q.promoId) await tx.promoCode.update({ where: { id: q.promoId }, data: { used: { increment: 1 } } });
      return tx.order.create({ data: {
        fulfilment: b.fulfilment, zoneId: q.zoneId, slotId: slot.id, slotDate, promoCodeId: q.promoId,
        subtotal: q.totals.subtotal, discount: q.totals.discount, deliveryFee: q.totals.deliveryFee, total: q.totals.total,
        guestName: b.name, guestPhone: b.phone, guestEmail: b.email || null, deliveryAddress: b.fulfilment === "DELIVERY" ? b.address : null, notes: b.notes || null,
        items: { createMany: { data: q.lines.map((l) => ({ productId: l.productId, name: l.name, unitPrice: l.price, quantity: l.quantity, lineTotal: l.lineTotal })) } },
        payments: { create: { method: "COD", amount: q.totals.total } } } });
    }, { timeout: 15_000, maxWait: 10_000 }); // the default of 5 seconds is tight on a slow connection
    return NextResponse.json({ id: order.id, orderNumber: order.orderNumber }, { status: 201 });
  } catch (e) {
    if (e instanceof StockError) return err("STOCK", e.message, 409);
    console.error(e); return err("SERVER", "Something went wrong. Please try again.", 500);
  }
}
