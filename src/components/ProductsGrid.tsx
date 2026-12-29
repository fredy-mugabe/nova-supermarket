"use client";
import { useMemo, useState } from "react";
import type { ShelfProduct } from "@/lib/shelf";
import ProductCard from "./ProductCard";

export default function ProductsGrid({ products, search = "" }: { products: ShelfProduct[]; search?: string }) {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState(search);
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const list = useMemo(
    // Search also looks at the choices, so typing "mango" finds Inyange juice.
    () => products.filter((p) => (cat === "All" || p.category === cat) &&
      p.variants.map((v) => `${v.name} ${v.unit}`).join(" ").toLowerCase().includes(q.trim().toLowerCase())),
    [products, cat, q]
  );
  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-2 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                cat === c ? "bg-[#0b0b0b] text-white" : "bg-white text-[#111111] ring-1 ring-[#0b0b0b]/15 hover:ring-[#e8590c]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" placeholder="Search products"
          className="w-full rounded-full bg-white px-5 py-3 text-base ring-1 ring-[#0b0b0b]/15 focus:outline-none focus:ring-2 focus:ring-[#e8590c] md:w-64"
        />
      </div>
      {list.length ? (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => <ProductCard key={p.variants[0].id} p={p} />)}
        </div>
      ) : (
        <p className="mt-16 text-center text-[#111111]/60">No products match “{q}”. Try another word or pick All.</p>
      )}
    </>
  );
}
