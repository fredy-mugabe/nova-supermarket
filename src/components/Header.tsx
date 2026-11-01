"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBasket } from "lucide-react";
import { useCart } from "@/lib/cart-store";
export default function Header() {
  const count = useCart((s) => s.lines.reduce((n, l) => n + l.quantity, 0));
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <header className="sticky top-3 z-40 px-3 pt-3">
      <div className="mx-auto flex max-w-5xl items-center justify-between rounded-full bg-white/90 py-2 pl-5 pr-2 shadow-card backdrop-blur-md">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-extrabold tracking-tight">
          <motion.span whileHover={{ rotate: -8, scale: 1.08 }} className="inline-flex"><Image src="/logo.png" alt="" width={46} height={31} priority /></motion.span>NOVA</Link>
        <nav className="flex items-center gap-1 text-sm font-semibold">
          <Link href="/shop" className="rounded-full px-4 py-2 transition hover:bg-peach">Shop</Link>
          <Link href="/#offers" className="hidden rounded-full px-4 py-2 transition hover:bg-peach sm:block">Offers</Link>
          <Link href="/cart" className="ml-1 flex items-center gap-2 rounded-full bg-night py-2.5 pl-4 pr-3 text-white transition hover:bg-brand active:scale-95">
            <ShoppingBasket size={18} aria-hidden />Basket
            <motion.span key={ready ? count : 0} initial={{ scale: 1.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 12 }}
              className="flex h-6 min-w-6 items-center justify-center rounded-full bg-brand px-1.5 text-xs font-bold">{ready ? count : 0}</motion.span></Link>
        </nav>
      </div>
    </header>);
}
