"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "@/lib/cart-store";
export default function AddToBasket(p: { id: string; slug: string; name: string; unit: string; price: number; stock: number }) {
  const [qty, setQty] = useState(1);
  const add = useCart((s) => s.add);
  if (p.stock < 1) return <p className="font-semibold text-white/60">Out of stock</p>;
  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center rounded-full bg-[#141414] ring-1 ring-white/15 text-white" role="group" aria-label="Quantity">
        <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-11 w-11 text-xl font-bold">−</button>
        <output aria-live="polite" className="w-8 text-center font-bold">{qty}</output>
        <button aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(p.stock, q + 1))} className="h-11 w-11 text-xl font-bold">+</button>
      </div>
      <motion.button whileTap={{ scale: 0.94 }} onClick={() => add(p, qty)} className="rounded-full bg-brand px-8 py-3 font-bold text-white hover:bg-brand-dark">Add to basket</motion.button>
    </div>);
}
