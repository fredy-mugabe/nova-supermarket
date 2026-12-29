import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { toCard } from "@/lib/catalog";
import { rwf } from "@/lib/format";
import AddToBasket from "@/components/AddToBasket";
import ShopCard from "@/components/ShopCard";
export const revalidate = 300;
const get = (slug: string) => db.product.findFirst({ where: { slug, deletedAt: null, isActive: true }, include: { category: true, images: { orderBy: { position: "asc" } } } });
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const p = await get(params.slug);
  return p ? { title: p.name, description: p.description ?? undefined } : {};
}
export default async function ProductPage({ params }: { params: { slug: string } }) {
  const p = await get(params.slug);
  if (!p) notFound();
  const related = await db.product.findMany({ where: { categoryId: p.categoryId, id: { not: p.id }, deletedAt: null, isActive: true }, take: 4, include: { category: true, images: { take: 1 } } });
  const price = Number(p.price), nutrition = (p.nutrition ?? null) as Record<string, string> | null;
  const ld = { "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.description, image: p.images.map((i) => i.url),
    offers: { "@type": "Offer", priceCurrency: "RWF", price, availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock" } };
  return (
    <main className="mx-auto max-w-6xl p-6 pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <div className="grid gap-10 md:grid-cols-2">
        {p.images[0]
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={p.images[0].url} alt={p.name} className="aspect-square w-full rounded-3xl bg-white object-contain p-6" />
          : <div className="flex aspect-square items-center justify-center rounded-3xl bg-[#141414] ring-1 ring-white/10 font-display text-9xl font-extrabold text-[#ff6a13]" aria-hidden>{p.name[0]}</div>}
        <div>
          <p className="text-sm font-semibold text-[#ff6a13]">{p.category.name}</p>
          <h1 className="mt-1 text-4xl font-extrabold text-white">{p.name}</h1>
          <p className="mt-1 text-white/70">{p.unit}</p>
          <p className="mt-4 text-3xl font-bold text-[#ff6a13]">{rwf(price)}</p>
          <p className="mt-1 text-sm font-semibold text-white/90">{p.stock < 1 ? "Out of stock" : p.stock <= p.lowStockAt ? `Only ${p.stock} left` : "In stock"}</p>
          {p.description && <p className="mt-4 max-w-prose text-white/80">{p.description}</p>}
          <div className="mt-6"><AddToBasket id={p.id} slug={p.slug} name={p.name} unit={p.unit} price={price} stock={p.stock} /></div>
          {nutrition && <dl className="mt-8 grid max-w-sm grid-cols-2 gap-2 rounded-2xl bg-[#141414] ring-1 ring-white/10 p-4 text-sm text-white">
            {Object.entries(nutrition).map(([k, v]) => <div key={k} className="contents"><dt className="font-semibold">{k}</dt><dd>{v}</dd></div>)}</dl>}
        </div>
      </div>
      {related.length > 0 && <><h2 className="mt-14 text-2xl font-bold text-white">You might also like</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">{related.map((r) => <ShopCard key={r.id} p={toCard(r)} />)}</div></>}
    </main>);
}
