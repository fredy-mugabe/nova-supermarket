"use client";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { rwf } from "@/lib/format";
import type { ProductCardData } from "@/lib/catalog";

// Card for database products: links to the product page and adds to the basket.
// (ProductCard is the other one: it orders the products in site.ts on WhatsApp.)
export default function ShopCard({ p }: { p: ProductCardData }) {
  const add = useCart((s) => s.add);
  return (
    <article className="group flex flex-col rounded-3xl bg-white p-3 text-[#111111] ring-1 ring-[#0b0b0b]/10 transition duration-300 hover:-translate-y-1 hover:ring-[#ff6a13]">
      <Link href={`/product/${p.slug}`} className="block">
        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-[#f1f1ee] font-display text-6xl font-extrabold text-[#ff6a13]">
          {p.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.image} alt="" loading="lazy" className="h-full w-full bg-white object-contain p-2" />
          ) : (
            <span aria-hidden>{p.name[0]}</span>
          )}
          {p.comparePrice && <span className="absolute left-3 top-3 rounded-full bg-[#ff6a13] px-3 py-1 font-body text-xs font-bold text-[#0b0b0b]">Offer</span>}
        </div>
        <div className="px-2 pt-3">
          <p className="font-semibold leading-tight">{p.name}</p>
          <p className="text-sm text-[#111111]/60">{p.unit}</p>
        </div>
      </Link>
      <div className="mt-auto flex items-center justify-between px-2 pb-1 pt-4">
        <div>
          <span className="font-display text-lg font-extrabold">{rwf(p.price)}</span>
          {p.comparePrice && <s className="ml-2 text-xs text-[#111111]/60">{rwf(p.comparePrice)}</s>}
        </div>
        {p.stock < 1 ? (
          <span className="text-xs font-semibold text-[#111111]/60">Sold out</span>
        ) : (
          <button
            type="button" aria-label={`Add ${p.name} to basket`}
            onClick={() => add({ id: p.id, slug: p.slug, name: p.name, unit: p.unit, price: p.price, stock: p.stock })}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#0b0b0b] text-white transition hover:bg-[#ff6a13] hover:text-[#0b0b0b]"
          >
            <Plus aria-hidden />
          </button>
        )}
      </div>
    </article>
  );
}
