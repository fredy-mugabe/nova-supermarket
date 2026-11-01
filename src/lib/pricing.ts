export type Line = { unitPrice: number; quantity: number };
export type Promo = { percentOff?: number | null; amountOff?: number | null; minSpend?: number | null };
export type Zone = { fee: number; freeAbove?: number | null };
/** Server-side total. Never trust client totals. All values are whole RWF. */
export function computeTotals(lines: Line[], promo: Promo | null, zone: Zone | null) {
  const subtotal = lines.reduce((s, l) => s + l.unitPrice * l.quantity, 0);
  let discount = 0;
  if (promo && subtotal >= (promo.minSpend ?? 0))
    discount = Math.min(subtotal, promo.percentOff ? Math.round((subtotal * promo.percentOff) / 100) : promo.amountOff ?? 0);
  const after = subtotal - discount;
  const deliveryFee = !zone || (zone.freeAbove != null && after >= zone.freeAbove) ? 0 : zone.fee;
  return { subtotal, discount, deliveryFee, total: after + deliveryFee };
}
