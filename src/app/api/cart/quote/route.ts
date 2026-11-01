import { NextResponse } from "next/server";
import { z } from "zod";
import { buildQuote } from "@/lib/quote";
const body = z.object({
  items: z.array(z.object({ productId: z.string().max(40), quantity: z.number().int().min(1).max(99) })).max(100),
  promo: z.string().trim().max(30).optional(), zoneId: z.string().max(40).optional(), fulfilment: z.enum(["DELIVERY", "PICKUP"]).optional(),
});
export async function POST(req: Request) {
  const p = body.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: { code: "VALIDATION", issues: p.error.flatten() } }, { status: 400 });
  const { promoId, ...q } = await buildQuote(p.data);
  return NextResponse.json(q);
}
