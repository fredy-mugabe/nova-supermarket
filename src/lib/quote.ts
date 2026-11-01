import { db } from "./db";
import { computeTotals } from "./pricing";
export type QuoteInput = { items: { productId: string; quantity: number }[]; promo?: string; zoneId?: string; fulfilment?: "DELIVERY" | "PICKUP" };
/** Single source of truth for prices: always from the database. */
export async function buildQuote(inp: QuoteInput) {
  const products = await db.product.findMany({ where: { id: { in: inp.items.map((i) => i.productId) }, deletedAt: null, isActive: true } });
  const byId = new Map(products.map((p) => [p.id, p]));
  const lines = inp.items.flatMap((i) => {
    const p = byId.get(i.productId); if (!p) return [];
    const quantity = Math.min(i.quantity, p.stock); if (quantity < 1) return [];
    const price = Number(p.price);
    return [{ productId: p.id, slug: p.slug, name: p.name, unit: p.unit, price, quantity, stock: p.stock, lineTotal: price * quantity }];
  });
  const adjusted = inp.items.some((i) => lines.find((l) => l.productId === i.productId)?.quantity !== i.quantity);
  const zones = await db.deliveryZone.findMany({ where: { active: true }, orderBy: { fee: "asc" } });
  const zone = inp.fulfilment === "PICKUP" ? null : zones.find((z) => z.id === inp.zoneId) ?? zones[0] ?? null;
  let promo: { code: string; ok: boolean; message: string } | null = null, rule = null, promoId: string | null = null;
  if (inp.promo) {
    const code = inp.promo.toUpperCase(), now = new Date();
    const pc = await db.promoCode.findUnique({ where: { code } });
    const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
    if (!pc || !pc.active || (pc.startsAt && pc.startsAt > now) || (pc.endsAt && pc.endsAt < now) || (pc.maxUses != null && pc.used >= pc.maxUses))
      promo = { code, ok: false, message: "This code is not valid." };
    else if (pc.minSpend && subtotal < Number(pc.minSpend))
      promo = { code, ok: false, message: `Spend at least ${Number(pc.minSpend).toLocaleString("en-US")} RWF to use this code.` };
    else { promo = { code, ok: true, message: "Code applied." }; promoId = pc.id; rule = { percentOff: pc.percentOff, amountOff: pc.amountOff == null ? null : Number(pc.amountOff) }; }
  }
  const totals = computeTotals(lines.map((l) => ({ unitPrice: l.price, quantity: l.quantity })), rule,
    zone ? { fee: Number(zone.fee), freeAbove: zone.freeAbove == null ? null : Number(zone.freeAbove) } : null);
  return { lines, totals, promo, promoId, adjusted, zones: zones.map((z) => ({ id: z.id, name: z.name, fee: Number(z.fee) })), zoneId: zone?.id ?? null };
}
