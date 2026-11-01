"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { rwf } from "@/lib/format";
import type { ProductCardData } from "@/lib/catalog";
export default function ProductCard({ p, i = 0 }: { p: ProductCardData; i?: number }) {
  const add = useCart((s) => s.add);
  const [pops, setPops] = useState(0);
  return (
    <motion.li initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }}
      transition={{ type: "spring", stiffness: 110, damping: 16, delay: (i % 4) * 0.06 }} whileHover={{ y: -6 }}
      className="group relative flex flex-col rounded-[1.75rem] bg-white p-3 shadow-card transition-shadow hover:shadow-[0_22px_44px_-16px_rgba(242,107,15,.45)]">
      <Link href={`/product/${p.slug}`} className="block">
        <div aria-hidden className="relative flex aspect-[4/3] items-center justify-center rounded-[1.25rem] bg-peach font-display text-6xl font-extrabold text-brand/70 transition-colors group-hover:bg-peach-deep">
          {p.name[0]}{p.comparePrice && <span className="absolute left-3 top-3 rounded-full bg-brand px-3 py-1 font-body text-xs font-bold text-white">Offer</span>}</div>
        <div className="px-2 pt-3"><p className="font-semibold leading-tight">{p.name}</p><p className="text-sm text-ink-muted">{p.unit}</p></div>
      </Link>
      <div className="mt-auto flex items-center justify-between px-2 pb-1 pt-4">
        <div><span className="font-display text-lg font-extrabold">{rwf(p.price)}</span>{p.comparePrice && <s className="ml-2 text-xs text-ink-muted">{rwf(p.comparePrice)}</s>}</div>
        {p.stock < 1 ? <span className="text-xs font-semibold text-ink-muted">Sold out</span> :
          <motion.button whileTap={{ scale: 0.85, rotate: 90 }} aria-label={`Add ${p.name} to basket`}
            onClick={() => { add({ id: p.id, slug: p.slug, name: p.name, unit: p.unit, price: p.price, stock: p.stock }); setPops((n) => n + 1); }}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white shadow-soft transition-colors hover:bg-night"><Plus aria-hidden /></motion.button>}
      </div>
      {pops > 0 && <motion.span key={pops} aria-hidden initial={{ opacity: 1, y: 0, scale: 0.7 }} animate={{ opacity: 0, y: -52, scale: 1.3 }} transition={{ duration: 0.8 }}
        className="pointer-events-none absolute bottom-14 right-4 rounded-full bg-night px-2 py-0.5 text-xs font-bold text-white">+1</motion.span>}
    </motion.li>);
}
