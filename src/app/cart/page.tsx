"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-store";
import { rwf } from "@/lib/format";
type Quote = { lines: { productId: string; name: string; unit: string; price: number; quantity: number; lineTotal: number }[];
  totals: { subtotal: number; discount: number; deliveryFee: number; total: number };
  promo: { ok: boolean; message: string } | null; zones: { id: string; name: string; fee: number }[]; zoneId: string | null };
export default function CartPage() {
  const { lines, setQty, remove, promo, setPromo } = useCart();
  const [mounted, setMounted] = useState(false);
  const [promoInput, setPromoInput] = useState(""), [zoneId, setZoneId] = useState<string | undefined>();
  const [quote, setQuote] = useState<Quote | null>(null);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!mounted) return;
    if (lines.length === 0) { setQuote(null); return; }
    const t = setTimeout(async () => {
      const r = await fetch("/api/cart/quote", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: lines.map((l) => ({ productId: l.id, quantity: l.quantity })), promo: promo || undefined, zoneId }) });
      if (r.ok) setQuote(await r.json());
    }, 250);
    return () => clearTimeout(t);
  }, [mounted, lines, promo, zoneId]);
  if (!mounted) return <main className="mx-auto max-w-4xl p-6"><h1 className="text-4xl font-extrabold">Your basket</h1></main>;
  if (lines.length === 0) return (<main className="mx-auto max-w-4xl p-6"><h1 className="text-4xl font-extrabold">Your basket</h1>
    <p className="mt-6">Your basket is empty. <Link href="/shop" className="font-bold text-brand-dark underline">Start shopping</Link></p></main>);
  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-4xl font-extrabold">Your basket</h1>
      <ul className="mt-6 divide-y divide-peach-deep">{lines.map((l) => (
        <li key={l.id} className="flex flex-wrap items-center gap-4 py-4">
          <div className="min-w-0 flex-1"><Link href={`/product/${l.slug}`} className="font-semibold">{l.name}</Link><p className="text-sm text-ink-muted">{l.unit}</p></div>
          <div className="flex items-center rounded-full bg-peach" role="group" aria-label={`Quantity for ${l.name}`}>
            <button aria-label="Decrease" onClick={() => setQty(l.id, l.quantity - 1)} className="h-10 w-10 font-bold">−</button>
            <output className="w-8 text-center font-bold">{l.quantity}</output>
            <button aria-label="Increase" onClick={() => setQty(l.id, l.quantity + 1)} className="h-10 w-10 font-bold">+</button></div>
          <span className="w-28 text-right font-bold">{rwf(l.price * l.quantity)}</span>
          <button onClick={() => remove(l.id)} className="text-sm font-semibold text-brand-dark underline">Remove</button>
        </li>))}</ul>
      <section className="mt-8 rounded-3xl bg-peach p-6" aria-label="Order summary">
        <div className="flex flex-wrap gap-2">
          <label htmlFor="promo" className="sr-only">Promo code</label>
          <input id="promo" value={promoInput} onChange={(e) => setPromoInput(e.target.value)} placeholder="Promo code" className="rounded-full bg-white px-4 py-2 outline-none focus-visible:ring-2 focus-visible:ring-brand" />
          <button onClick={() => setPromo(promoInput)} className="rounded-full bg-brand px-5 py-2 font-bold text-white hover:bg-brand-dark">Apply</button>
          {quote?.promo && <p role="status" className={`self-center text-sm font-semibold ${quote.promo.ok ? "text-green-800" : "text-red-700"}`}>{quote.promo.message}</p>}
        </div>
        {quote && quote.zones.length > 0 && (<div className="mt-4"><label htmlFor="zone" className="text-sm font-semibold">Delivery area</label>
          <select id="zone" value={quote.zoneId ?? ""} onChange={(e) => setZoneId(e.target.value)} className="ml-3 rounded-full bg-white px-4 py-2">
            {quote.zones.map((z) => <option key={z.id} value={z.id}>{z.name} ({rwf(z.fee)})</option>)}</select></div>)}
        {quote && <dl className="mt-6 space-y-2">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{rwf(quote.totals.subtotal)}</dd></div>
          {quote.totals.discount > 0 && <div className="flex justify-between"><dt>Discount</dt><dd>−{rwf(quote.totals.discount)}</dd></div>}
          <div className="flex justify-between"><dt>Delivery (estimate)</dt><dd>{quote.totals.deliveryFee === 0 ? "Free" : rwf(quote.totals.deliveryFee)}</dd></div>
          <div className="flex justify-between border-t border-peach-deep pt-2 text-xl font-extrabold"><dt>Total</dt><dd>{rwf(quote.totals.total)}</dd></div></dl>}
        <Link href="/checkout" className="mt-6 block rounded-full bg-brand py-3 text-center font-bold text-white hover:bg-brand-dark">Go to checkout</Link>
      </section>
    </main>);
}
