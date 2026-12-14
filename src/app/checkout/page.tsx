import type { Metadata } from "next";
import { db } from "@/lib/db";
import CheckoutForm from "./CheckoutForm";
export const metadata: Metadata = { title: "Checkout" };
export const dynamic = "force-dynamic";
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export default async function Checkout() {
  const slots = await db.deliverySlot.findMany({ where: { active: true }, orderBy: { startTime: "asc" } });
  const kg = Date.now() + 2 * 3600e3; // Kigali time (UTC+2)
  const nowHM = new Date(kg + 3600e3).toISOString().slice(11, 16); // 1 hour lead time
  const seen = new Set<string>(), options: { value: string; label: string }[] = [];
  for (let i = 0; i < 4; i++) {
    const d = new Date(kg + i * 864e5), wd = d.getUTCDay() === 0 ? 7 : d.getUTCDay(), date = d.toISOString().slice(0, 10);
    for (const s of slots) {
      if (s.weekday !== wd || (i === 0 && s.startTime <= nowHM)) continue;
      const key = `${date}${s.startTime}`; if (seen.has(key)) continue; seen.add(key);
      options.push({ value: `${s.id}|${date}`, label: `${i === 0 ? "Today" : DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}, ${s.startTime} to ${s.endTime}` });
    }
  }
  return (<main className="mx-auto max-w-5xl p-6 pt-36"><h1 className="text-4xl font-extrabold text-white">Checkout</h1><CheckoutForm slotOptions={options} /></main>);
}
