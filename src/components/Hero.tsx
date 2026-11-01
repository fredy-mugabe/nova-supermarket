"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, Leaf, Truck, Search } from "lucide-react";
const words = ["Fresh", "food,", "made", "easy"];
const chips = [
  { Icon: Truck, t: "Free delivery over 25,000 RWF", pos: "-left-2 top-6 md:-left-8", d: 0 },
  { Icon: Leaf, t: "Picked fresh today", pos: "-right-1 top-1/2 md:-right-6", d: 1 },
  { Icon: Clock, t: "Pickup in 1 hour", pos: "bottom-4 left-4 md:left-0", d: 2 },
];
export default function Hero() {
  return (
    <section className="px-3 pt-3">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-night text-white">
        <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden className="absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-brand-dark/30 blur-3xl" />
        <div className="relative grid items-center gap-10 p-7 py-14 md:grid-cols-[1.1fr_0.9fr] md:p-14">
          <div>
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-peach-deep">
              Your neighbourhood supermarket, online</motion.p>
            <h1 className="mt-5 flex flex-wrap gap-x-4 text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl">
              {words.map((w, i) => (
                <span key={w} className="inline-block overflow-hidden pb-2">
                  <motion.span className="inline-block" initial={{ y: "110%", rotate: 4 }} animate={{ y: 0, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.15 + i * 0.1 }}>{w}</motion.span></span>))}
            </h1>
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="mt-5 max-w-md text-lg text-white/70">
              Order groceries for home delivery or store pickup. Pick a time, we do the rest.</motion.p>
            <motion.form action="/shop" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, type: "spring", stiffness: 100 }}
              className="mt-8 flex max-w-lg items-center gap-2 rounded-full bg-white p-2 pl-5 text-ink shadow-soft">
              <Search size={18} aria-hidden className="text-ink-muted" />
              <label htmlFor="q" className="sr-only">Search products</label>
              <input id="q" name="q" placeholder="Search tomatoes, milk, bread" className="min-w-0 flex-1 bg-transparent outline-none" />
              <button className="rounded-full bg-brand px-6 py-3 font-bold text-white transition hover:bg-brand-dark active:scale-95">Search</button>
            </motion.form>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05 }} className="mt-5 flex flex-wrap items-center gap-2 text-sm text-white/60">
              Popular:{["Tomatoes", "Milk", "Bread", "Rice"].map((s) => <Link key={s} href={`/shop?q=${s}`} className="rounded-full bg-white/10 px-3 py-1 text-white transition hover:bg-brand">{s}</Link>)}
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 70, damping: 14, delay: 0.35 }} className="relative mx-auto w-full max-w-md">
            <motion.div animate={{ y: [0, -8, 0], rotate: [-2, 0, -2] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-[2.25rem] bg-white p-8 shadow-[0_30px_80px_-20px_rgba(242,107,15,.6)]">
              <Image src="/logo.png" alt="NOVA shopping cart full of vegetables" width={460} height={314} priority className="h-auto w-full" /></motion.div>
            {chips.map(({ Icon, t, pos, d }) => (
              <motion.div key={t} className={`absolute ${pos} flex items-center gap-2 rounded-full bg-white py-2 pl-2 pr-4 text-sm font-semibold text-ink shadow-card`}
                initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                transition={{ opacity: { delay: 1 + d * 0.15 }, scale: { type: "spring", delay: 1 + d * 0.15 }, y: { duration: 4, repeat: Infinity, delay: d, ease: "easeInOut" } }}>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-peach-deep text-brand-dark"><Icon size={16} aria-hidden /></span>{t}</motion.div>))}
          </motion.div>
        </div>
      </div>
    </section>);
}
