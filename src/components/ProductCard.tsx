"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { useCart } from "@/lib/cart-store";
import { rwf } from "@/lib/format";
import type { ShelfProduct } from "@/lib/shelf";

/** A product with its flavours and sizes. The photo, price and stock follow the one that is picked. */
export default function ProductCard({ p }: { p: ShelfProduct }) {
  const add = useCart((s) => s.add);
  const [index, setIndex] = useState(0);
  const many = p.variants.length > 1;
  const v = p.variants[index] ?? p.variants[0];
  const go = (step: number) => setIndex((i) => (i + step + p.variants.length) % p.variants.length);
  const touchX = useRef(0);
  const arrow = "absolute top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-[#0b0b0b]/70 text-lg text-white hover:bg-[#ff6a13]";

  return (
    <article className="group flex flex-col overflow-hidden card rounded-3xl bg-white ring-1 ring-[#0b0b0b]/10 transition duration-300 hover:-translate-y-1 hover:ring-[#ff6a13]">
      <div
        className="relative aspect-square overflow-hidden bg-[#f1f1ee]"
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const moved = e.changedTouches[0].clientX - touchX.current;
          if (many && Math.abs(moved) > 40) go(moved < 0 ? 1 : -1); // swipe left = next photo
        }}
      >
        {/* All photos sit side by side; moving the strip shows one at a time. */}
        <div className="flex h-full transition-transform duration-500 ease-out" style={{ transform: `translateX(-${index * 100}%)` }}>
          {p.variants.map((x, i) => (
            <Link key={x.id} href={`/product/${x.slug}`} aria-hidden={i !== index} tabIndex={i === index ? 0 : -1} className="h-full w-full shrink-0">
              {x.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={x.image} alt={`${x.name}, ${x.unit}`} loading="lazy" className="h-full w-full bg-white object-contain p-2" />
              ) : (
                <span className="grid h-full w-full place-items-center font-display text-7xl font-extrabold text-[#ff6a13]">{p.name[0]}</span>
              )}
            </Link>
          ))}
        </div>
        {many && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label={`Previous ${p.name}`} className={`${arrow} left-2`}>‹</button>
            <button type="button" onClick={() => go(1)} aria-label={`Next ${p.name}`} className={`${arrow} right-2`}>›</button>
            <div className="absolute bottom-3 right-3 flex gap-1" aria-hidden>
              {p.variants.map((x, i) => <span key={x.id} className={`h-1.5 rounded-full transition-all ${i === index ? "w-4 bg-[#ff6a13]" : "w-1.5 bg-[#0b0b0b]/30"}`} />)}
            </div>
          </>
        )}
        <span className="pointer-events-none absolute bottom-3 left-3 -rotate-2 rounded-md bg-[#ff6a13] px-3 py-1 font-display text-base font-extrabold text-[#0b0b0b] shadow-md sm:text-lg">
          {rwf(v.price)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="font-display text-lg font-bold leading-tight text-[#111111] sm:text-xl">
          <Link href={`/product/${v.slug}`} className="hover:text-[#c2410c]">{p.name}</Link>
        </h3>
        <p className="text-xs text-[#111111]/60 sm:text-sm">{v.unit} · {p.category}</p>
        {many && (
          <div role="radiogroup" aria-label={`Choose ${p.name}`} className="mt-3 flex flex-wrap gap-1.5">
            {p.variants.map((x, i) => (
              <button
                key={x.id} type="button" role="radio" aria-checked={index === i} onClick={() => setIndex(i)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  index === i ? "bg-[#ff6a13] text-[#0b0b0b]" : "bg-[#f1f1ee] text-[#111111] hover:ring-1 hover:ring-[#ff6a13]"
                }`}
              >
                {x.label}
              </button>
            ))}
          </div>
        )}
        <div className="mt-auto pt-3 sm:pt-4">
          <button
            type="button" disabled={v.stock < 1} aria-label={v.stock < 1 ? `${v.name} is sold out` : `Add ${v.name} ${v.unit} to basket`}
            onClick={() => add({ id: v.id, slug: v.slug, name: v.name, unit: v.unit, price: v.price, stock: v.stock })}
            className="block w-full rounded-full bg-[#0b0b0b] px-3 py-3 text-center text-xs font-semibold text-white transition hover:bg-[#ff6a13] hover:text-[#0b0b0b] disabled:bg-[#f1f1ee] disabled:text-[#111111]/60 sm:px-4 sm:text-sm"
          >
            {v.stock < 1 ? "Sold out" : "Add to basket"}
          </button>
        </div>
      </div>
    </article>
  );
}
