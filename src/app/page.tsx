import Link from "next/link";
import { Leaf, Truck, Store, HandCoins } from "lucide-react";
import { db } from "@/lib/db";
import { toCard } from "@/lib/catalog";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import ProductCard from "@/components/ProductCard";
export const revalidate = 300;
const emoji: Record<string, string> = { fresh: "🥬", bakery: "🥐", dairy: "🧀", drinks: "🧃", snacks: "🍿", pantry: "🍚", household: "🧼" };
const tile = "rounded-[2rem] p-7 transition hover:-translate-y-1";
export default async function Home() {
  const include = { category: true, images: { take: 1 } } as const;
  const [cats, offers, featured] = await Promise.all([
    db.category.findMany({ orderBy: { sortOrder: "asc" } }),
    db.product.findMany({ where: { isOffer: true, deletedAt: null, isActive: true }, take: 4, include }),
    db.product.findMany({ where: { isOffer: false, deletedAt: null, isActive: true }, take: 8, orderBy: { createdAt: "desc" }, include })]);
  return (
    <main>
      <Hero />
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <div className="flex items-end justify-between gap-4"><h2 className="text-4xl font-extrabold tracking-tight">Shop by aisle</h2>
          <Link href="/shop" className="rounded-full bg-white px-5 py-2 text-sm font-bold shadow-card transition hover:bg-brand hover:text-white">See everything</Link></div>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">{cats.map((c, i) => (
          <li key={c.id}><Link href={`/shop?category=${c.slug}`} className={`group flex flex-col items-center gap-3 rounded-[1.75rem] p-5 text-center font-semibold transition hover:-translate-y-1 hover:shadow-card ${i % 2 ? "bg-peach-deep" : "bg-peach"}`}>
            <span aria-hidden className="text-4xl transition-transform group-hover:rotate-12 group-hover:scale-125">{emoji[c.slug] ?? "🛒"}</span>{c.name}</Link></li>))}</ul>
      </section>
      <section id="offers" className="mx-3 mt-16 scroll-mt-24">
        <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-peach p-6 md:p-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div><h2 className="text-4xl font-extrabold tracking-tight">This week's offers</h2><p className="mt-1 text-ink-muted">New offers land every Monday.</p></div>
            <Countdown /></div>
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">{offers.map((p, i) => <ProductCard key={p.id} p={toCard(p)} i={i} />)}</ul>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <h2 className="text-4xl font-extrabold tracking-tight">Fresh in the shop</h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">{featured.map((p, i) => <ProductCard key={p.id} p={toCard(p)} i={i} />)}</ul>
      </section>
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <h2 className="text-4xl font-extrabold tracking-tight">Why NOVA</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className={`${tile} relative overflow-hidden bg-brand text-white md:col-span-2 md:row-span-1`}>
            <div aria-hidden className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-white/15" />
            <Truck aria-hidden className="relative" size={30} />
            <h3 className="relative mt-6 max-w-sm text-3xl font-extrabold leading-tight">Order by lunch, on your table by dinner.</h3>
            <p className="relative mt-2 max-w-sm text-white/85">Pick a delivery slot that suits you, or collect from the shop for free.</p>
            <Link href="/shop" className="relative mt-6 inline-block rounded-full bg-white px-6 py-3 font-bold text-brand-dark transition hover:bg-night hover:text-white">Start shopping</Link></div>
          <div className={`${tile} bg-white shadow-card`}><span className="flex h-12 w-12 items-center justify-center rounded-full bg-peach-deep text-brand-dark"><Leaf aria-hidden /></span>
            <h3 className="mt-5 text-xl font-bold">Fresh every day</h3><p className="mt-1 text-ink-muted">Fruit, vegetables and bread restocked each morning.</p></div>
          <div className={`${tile} bg-white shadow-card`}><span className="flex h-12 w-12 items-center justify-center rounded-full bg-peach-deep text-brand-dark"><Store aria-hidden /></span>
            <h3 className="mt-5 text-xl font-bold">Free store pickup</h3><p className="mt-1 text-ink-muted">Ready within the hour. Pay when you collect.</p></div>
          <div className={`${tile} bg-night text-white md:col-span-2`}><HandCoins aria-hidden size={30} className="text-brand" />
            <h3 className="mt-5 text-2xl font-bold">Fair prices, new deals every Monday</h3><p className="mt-1 max-w-md text-white/70">Weekly offers on the things your family actually buys.</p>
            <Link href="/#offers" className="mt-5 inline-block rounded-full bg-white/10 px-5 py-2 font-bold transition hover:bg-brand">See this week's offers</Link></div>
        </div>
      </section>
    </main>);
}
