import { describe, it, expect } from "vitest";
import { computeTotals } from "./pricing";
describe("computeTotals", () => {
  it("applies percent promo and free delivery threshold", () => {
    const r = computeTotals([{ unitPrice: 10000, quantity: 3 }], { percentOff: 10 }, { fee: 1500, freeAbove: 25000 });
    expect(r).toEqual({ subtotal: 30000, discount: 3000, deliveryFee: 0, total: 27000 });
  });
  it("charges delivery below threshold and ignores promo under minSpend", () => {
    const r = computeTotals([{ unitPrice: 1000, quantity: 2 }], { percentOff: 10, minSpend: 5000 }, { fee: 1500 });
    expect(r.total).toBe(3500);
  });
});
