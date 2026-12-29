"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
export type CartLine = { id: string; slug: string; name: string; unit: string; price: number; stock: number; quantity: number };
export type Delivery = { mode: "DELIVERY" | "PICKUP"; address: string };
type State = {
  lines: CartLine[]; promo: string; setPromo: (c: string) => void; toast: string | null;
  delivery: Delivery; setDelivery: (d: Delivery) => void; // chosen on the home page, used at checkout
  add: (l: Omit<CartLine, "quantity">, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void; clear: () => void; dismiss: () => void;
};
export const useCart = create<State>()(persist((set) => ({
  lines: [], promo: "", setPromo: (promo) => set({ promo }), toast: null,
  delivery: { mode: "DELIVERY", address: "" }, setDelivery: (delivery) => set({ delivery }),
  add: (l, qty = 1) => set((s) => {
    const ex = s.lines.find((x) => x.id === l.id);
    const quantity = Math.min(l.stock, (ex?.quantity ?? 0) + qty);
    if (quantity < 1) return { toast: `${l.name} is out of stock` };
    const lines = ex ? s.lines.map((x) => (x.id === l.id ? { ...x, ...l, quantity } : x)) : [...s.lines, { ...l, quantity }];
    return { lines, toast: `${l.name} added to your basket` };
  }),
  setQty: (id, qty) => set((s) => ({ lines: s.lines.map((x) => x.id === id ? { ...x, quantity: Math.max(1, Math.min(x.stock, qty)) } : x) })),
  remove: (id) => set((s) => ({ lines: s.lines.filter((x) => x.id !== id) })),
  clear: () => set({ lines: [], promo: "", delivery: { mode: "DELIVERY", address: "" } }),
  dismiss: () => set({ toast: null }),
}), { name: "nova-basket", partialize: (s) => ({ lines: s.lines, promo: s.promo, delivery: s.delivery }) }));
