"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ShoppingBasket } from "lucide-react";
import { useCart } from "@/lib/cart-store";

/** Basket button for the menu, with the number of items in it. */
export default function BasketLink() {
  const items = useCart((s) => s.lines.reduce((n, l) => n + l.quantity, 0));
  // The basket is saved in the browser, so the server can't know the number. Show it after loading.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const count = ready ? items : 0;
  return (
    <Link href="/cart" aria-label={`Basket, ${count} ${count === 1 ? "item" : "items"}`}
      className="relative grid h-11 w-11 place-items-center rounded-full hover:bg-white/10">
      <ShoppingBasket size={22} aria-hidden />
      {count > 0 && (
        <span aria-hidden className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-[#ff6a13] px-1 text-xs font-bold text-[#0a0a0a]">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
