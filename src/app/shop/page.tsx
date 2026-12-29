import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { db } from "@/lib/db";
import { filterSchema, searchProducts } from "@/lib/catalog";
import ShopCard from "@/components/ShopCard";
import SearchBox from "@/components/SearchBox";
export const metadata: Metadata = { title: "Shop" };
export const dynamic = "force-dynamic";
export default async function Shop({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  const parsed = filterSchema.safeParse(searchParams);
  const f = parsed.success ? parsed.data : filterSchema.parse({});
  const [{ items, total, pages }, cats] = await Promise.all([searchProducts(f), db.category.findMany({ where: { products: { some: { deletedAt: null, isActive: true } } }, orderBy: { sortOrder: "asc" } })]);
  const link = (page: number) => { const n = new URLSearchParams(searchParams as Record<string, string>); n.set("page", String(page)); return `/shop?${n}`; };
  const field = "rounded-full bg-[#141414] text-white placeholder:text-white/40 ring-1 ring-white/20 px-4 py-2 outline-none focus-visible:ring-2 focus-visible:ring-brand";
  return (
    <main className="mx-auto max-w-6xl p-6 pt-36">
      <h1 className="text-4xl font-extrabold text-white">Shop</h1>
      <div className="mt-4 max-w-xl"><Suspense><SearchBox /></Suspense></div>
      <form className="mt-4 flex flex-wrap items-center gap-3 text-sm">
        {f.q && <input type="hidden" name="q" value={f.q} />}
        <select name="category" defaultValue={f.category ?? ""} aria-label="Category" className={field}>
          <option value="" className="bg-[#141414] text-white">All aisles</option>{cats.map((c) => <option key={c.id} value={c.slug} className="bg-[#141414] text-white">{c.name}</option>)}</select>
        <input name="minPrice" type="number" min={0} placeholder="Min RWF" defaultValue={f.minPrice} aria-label="Minimum price" className={`${field} w-28`} />
        <input name="maxPrice" type="number" min={0} placeholder="Max RWF" defaultValue={f.maxPrice} aria-label="Maximum price" className={`${field} w-28`} />
        <label className="flex items-center gap-2"><input type="checkbox" name="inStock" value="true" defaultChecked={!!f.inStock} />In stock</label>
        <label className="flex items-center gap-2"><input type="checkbox" name="offer" value="true" defaultChecked={!!f.offer} />On offer</label>
        <select name="sort" defaultValue={f.sort} aria-label="Sort by" className={field}>
          <option value="newest" className="bg-[#141414] text-white">Newest</option><option value="price_asc" className="bg-[#141414] text-white">Price: low to high</option><option value="price_desc" className="bg-[#141414] text-white">Price: high to low</option></select>
        <button className="rounded-full bg-brand px-5 py-2 font-bold text-white hover:bg-brand-dark">Apply filters</button>
      </form>
      <p className="mt-6 text-sm text-white/70">{total} products</p>
      {items.length === 0
        ? <p className="mt-8 text-white/80">No products match. <Link href="/shop" className="font-bold text-[#ff6a13] underline">Clear filters</Link></p>
        : <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">{items.map((p) => <ShopCard key={p.id} p={p} />)}</div>}
      {pages > 1 && <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-4 font-semibold">
        {f.page > 1 && <Link href={link(f.page - 1)}>Previous</Link>}<span>Page {f.page} of {pages}</span>
        {f.page < pages && <Link href={link(f.page + 1)}>Next</Link>}</nav>}
    </main>);
}
