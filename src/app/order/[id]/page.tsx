import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { rwf } from "@/lib/format";
import StatusTracker from "./StatusTracker";
export const metadata: Metadata = { title: "Your order", robots: { index: false } };
export const dynamic = "force-dynamic";
const ORDER = ["PENDING", "CONFIRMED", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED"] as const;
export default async function OrderPage({ params }: { params: { id: string } }) {
  const o = await db.order.findUnique({ where: { id: params.id }, include: { items: true, slot: true } });
  if (!o) notFound();
  const pickup = o.fulfilment === "PICKUP";
  const steps = ["Placed", "Confirmed", "Packing", pickup ? "Ready" : "On the way", pickup ? "Collected" : "Delivered"];
  const when = o.slotDate ? new Date(o.slotDate).toLocaleString("en-GB", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "Africa/Kigali" }) : null;
  return (
    <main className="mx-auto max-w-3xl p-6 pt-36">
      <p aria-hidden className="text-6xl">🎉</p>
      <h1 className="mt-2 text-4xl font-extrabold text-white">Thank you, {o.guestName?.split(" ")[0]}!</h1>
      <p className="mt-2 text-white/80">Order #{o.orderNumber} is in. {when && <>We'll {pickup ? "have it ready" : "deliver"} on <strong>{when}</strong>.</>} Pay with cash when you {pickup ? "collect" : "receive"} it.</p>
      {o.status === "CANCELLED" ? <p className="mt-8 rounded-2xl bg-[#141414] ring-1 ring-white/10 p-4 font-semibold text-white">This order was cancelled.</p> : <StatusTracker steps={steps} current={ORDER.indexOf(o.status as (typeof ORDER)[number])} />}
      <section className="mt-10 rounded-3xl bg-[#141414] ring-1 ring-white/15 p-6 text-white">
        <ul className="space-y-1">{o.items.map((i) => <li key={i.id} className="flex justify-between"><span>{i.quantity} × {i.name}</span><span>{rwf(Number(i.lineTotal))}</span></li>)}</ul>
        <dl className="mt-4 space-y-1 border-t border-white/15 pt-3">
          <div className="flex justify-between"><dt className="text-white/80">Subtotal</dt><dd>{rwf(Number(o.subtotal))}</dd></div>
          {Number(o.discount) > 0 && <div className="flex justify-between text-green-400"><dt>Discount</dt><dd>−{rwf(Number(o.discount))}</dd></div>}
          <div className="flex justify-between"><dt className="text-white/80">{pickup ? "Pickup" : "Delivery"}</dt><dd>{Number(o.deliveryFee) === 0 ? "Free" : rwf(Number(o.deliveryFee))}</dd></div>
          <div className="flex justify-between pt-2 text-xl font-extrabold text-white"><dt>Total</dt><dd>{rwf(Number(o.total))}</dd></div></dl>
        {o.deliveryAddress && <p className="mt-4 text-sm text-white/70">Delivering to: {o.deliveryAddress}</p>}
      </section>
      <p className="mt-6 text-sm text-white/70">Save this page link to check your order status later.</p>
      <Link href="/shop" className="mt-6 inline-block rounded-full bg-brand px-6 py-3 font-bold text-white hover:bg-brand-dark">Keep shopping</Link>
    </main>);
}
