"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/cart-store";
import { rwf } from "@/lib/format";
type Quote = { lines: { productId: string; name: string; quantity: number; lineTotal: number }[]; totals: { subtotal: number; discount: number; deliveryFee: number; total: number };
  promo: { ok: boolean; message: string } | null; zones: { id: string; name: string; fee: number }[]; zoneId: string | null };
const field = "w-full rounded-2xl bg-[#141414] text-white placeholder:text-white/40 ring-1 ring-white/15 px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-brand";
export default function CheckoutForm({ slotOptions }: { slotOptions: { value: string; label: string }[] }) {
  const router = useRouter();
  const { lines, promo, clear, setPromo } = useCart();
  const [mounted, setMounted] = useState(false);
  const [fulfilment, setFulfilment] = useState<"DELIVERY" | "PICKUP">("DELIVERY");
  const [zoneId, setZoneId] = useState<string>();
  const [f, setF] = useState({ name: "", phone: "", email: "", address: "", notes: "", slot: "" });
  const [quote, setQuote] = useState<Quote | null>(null), [error, setError] = useState(""), [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  useEffect(() => {
    const d = useCart.getState().delivery; // chosen on the home page
    setFulfilment(d.mode); setF((x) => ({ ...x, address: d.address })); setMounted(true);
  }, []);
  useEffect(() => {
    if (!mounted || lines.length === 0) return;
    fetch("/api/cart/quote", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: lines.map((l) => ({ productId: l.id, quantity: l.quantity })), promo: promo || undefined, zoneId, fulfilment }) })
      .then((r) => r.json()).then(setQuote).catch(() => {});
  }, [mounted, lines, promo, zoneId, fulfilment]);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError("");
    const r = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...f, items: lines.map((l) => ({ productId: l.id, quantity: l.quantity })), promo: promo || undefined, zoneId, fulfilment, payment: "COD" }) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) { clear(); setPromo(""); router.push(`/order/${j.id}`); } else { setError(j.error?.message ?? "Something went wrong."); setBusy(false); }
  }
  if (!mounted) return null;
  if (lines.length === 0) return <p className="mt-6 text-white/80">Your basket is empty. <Link href="/products" className="font-bold text-[#ff6a13] underline">Start shopping</Link></p>;
  const Choice = ({ v, title, sub }: { v: "DELIVERY" | "PICKUP"; title: string; sub: string }) => (
    <button type="button" aria-pressed={fulfilment === v} onClick={() => setFulfilment(v)}
      className={`flex-1 rounded-3xl p-4 text-left transition ${fulfilment === v ? "bg-brand text-white shadow-soft" : "bg-[#141414] ring-1 ring-white/15 text-white hover:bg-white/10"}`}>
      <span className="block font-bold">{title}</span><span className="text-sm opacity-90">{sub}</span></button>);
  return (
    <form onSubmit={submit} className="mt-6 grid gap-8 md:grid-cols-[1fr_340px]">
      <div className="space-y-6">
        <fieldset><legend className="mb-2 font-bold text-white">How would you like your order?</legend>
          <div className="flex gap-3"><Choice v="DELIVERY" title="Home delivery" sub="We bring it to you" /><Choice v="PICKUP" title="Store pickup" sub="Free, collect in store" /></div></fieldset>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block"><span className="mb-1 block text-sm font-semibold text-white">Full name</span><input required value={f.name} onChange={set("name")} autoComplete="name" className={field} /></label>
          <label className="block"><span className="mb-1 block text-sm font-semibold text-white">Phone number</span><input required value={f.phone} onChange={set("phone")} autoComplete="tel" inputMode="tel" placeholder="+250 7xx xxx xxx" className={field} /></label>
          <label className="block sm:col-span-2"><span className="mb-1 block text-sm font-semibold text-white">Email (optional, for your receipt)</span><input type="email" value={f.email} onChange={set("email")} autoComplete="email" className={field} /></label>
        </div>
        <AnimatePresence initial={false}>{fulfilment === "DELIVERY" && (
          <motion.div key="addr" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="space-y-4 overflow-hidden">
            <label className="block"><span className="mb-1 block text-sm font-semibold text-white">Delivery address</span><textarea required={fulfilment === "DELIVERY"} rows={2} value={f.address} onChange={set("address")} placeholder="Street, house number, landmark" className={field} /></label>
            {quote && quote.zones.length > 0 && <label className="block"><span className="mb-1 block text-sm font-semibold text-white">Delivery area</span>
              <select value={quote.zoneId ?? ""} onChange={(e) => setZoneId(e.target.value)} className={field}>{quote.zones.map((z) => <option key={z.id} value={z.id} className="bg-[#141414] text-white">{z.name} ({rwf(z.fee)})</option>)}</select></label>}
          </motion.div>)}</AnimatePresence>
        <label className="block"><span className="mb-1 block text-sm font-semibold text-white">{fulfilment === "DELIVERY" ? "Delivery time" : "Pickup time"}</span>
          <select required value={f.slot} onChange={set("slot")} className={field}><option value="" className="bg-[#141414] text-white">Choose a time</option>{slotOptions.map((o) => <option key={o.value} value={o.value} className="bg-[#141414] text-white">{o.label}</option>)}</select></label>
        <label className="block"><span className="mb-1 block text-sm font-semibold text-white">Note for the team (optional)</span><input value={f.notes} onChange={set("notes")} className={field} /></label>
        <fieldset><legend className="mb-2 font-bold text-white">Payment</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            <label className="flex items-center gap-3 rounded-2xl bg-brand/10 p-3 ring-2 ring-brand text-white"><input type="radio" checked readOnly />Cash on {fulfilment === "DELIVERY" ? "delivery" : "pickup"}</label>
            {["MTN MoMo", "Airtel Money", "Card"].map((m) => <label key={m} className="flex items-center gap-3 rounded-2xl bg-[#141414] ring-1 ring-white/10 p-3 opacity-60 text-white"><input type="radio" disabled />{m} <span className="text-xs text-white/60">(coming soon)</span></label>)}</div></fieldset>
      </div>
      <aside className="h-fit rounded-3xl bg-[#141414] ring-1 ring-white/15 p-6 text-white md:sticky md:top-24" aria-label="Order summary">
        <h2 className="text-xl font-bold">Your order</h2>
        <ul className="mt-3 space-y-1 text-sm">{(quote?.lines ?? []).map((l) => <li key={l.productId} className="flex justify-between gap-2"><span>{l.quantity} × {l.name}</span><span>{rwf(l.lineTotal)}</span></li>)}</ul>
        {quote && <dl className="mt-4 space-y-1 border-t border-white/15 pt-3">
          <div className="flex justify-between"><dt className="text-white/80">Subtotal</dt><dd>{rwf(quote.totals.subtotal)}</dd></div>
          {quote.totals.discount > 0 && <div className="flex justify-between text-green-400"><dt>Discount</dt><dd>−{rwf(quote.totals.discount)}</dd></div>}
          <div className="flex justify-between"><dt className="text-white/80">{fulfilment === "DELIVERY" ? "Delivery" : "Pickup"}</dt><dd>{quote.totals.deliveryFee === 0 ? "Free" : rwf(quote.totals.deliveryFee)}</dd></div>
          <div className="flex justify-between pt-2 text-xl font-extrabold"><dt>Total</dt><dd>{rwf(quote.totals.total)}</dd></div></dl>}
        {error && <p role="alert" className="mt-4 rounded-2xl bg-red-900/60 ring-1 ring-red-500/40 p-3 text-sm font-semibold text-white">{error}</p>}
        <motion.button whileTap={{ scale: 0.97 }} disabled={busy} className="mt-5 w-full rounded-full bg-brand py-3 font-bold text-white shadow-soft hover:bg-brand-dark disabled:opacity-60">{busy ? "Placing order…" : "Place order"}</motion.button>
      </aside>
    </form>);
}
