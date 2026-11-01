"use client";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { store } from "@/lib/store-info";
export default function Footer() {
  const [email, setEmail] = useState(""), [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
    const j = await r.json().catch(() => ({}));
    setMsg(r.ok ? { ok: true, text: "You're on the list. Thank you!" } : { ok: false, text: j.error?.message ?? "Something went wrong." });
    if (r.ok) setEmail("");
  }
  return (
    <footer className="mt-20 px-3 pb-3">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-night p-8 text-white md:p-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="flex items-center gap-2 font-display text-2xl font-extrabold"><span className="rounded-xl bg-white p-1.5"><Image src="/logo.png" alt="" width={46} height={31} /></span>NOVA</p>
            <p className="mt-3 text-white/70">Fresh food, made easy.</p>
            <address className="mt-4 text-sm not-italic text-white/80">{store.address}<br />{store.phone}</address>
            <h2 className="mt-6 font-bold">Opening hours</h2>
            <dl className="mt-1 text-sm">{store.hours.map(([d, h]) => <div key={d} className="flex gap-3"><dt className="w-24 text-white/60">{d}</dt><dd>{h}</dd></div>)}</dl></div>
          <iframe title="Map showing the NOVA store location" loading="lazy" className="h-60 w-full rounded-3xl"
            src="https://www.openstreetmap.org/export/embed.html?bbox=30.04%2C-1.97%2C30.10%2C-1.93&layer=mapnik" />
          <div><h2 className="font-display text-2xl font-bold">Weekly offers in your inbox</h2><p className="mt-1 text-sm text-white/70">New deals every Monday. No spam.</p>
            <form onSubmit={submit} className="mt-4 flex gap-2 rounded-full bg-white p-2 text-ink">
              <label htmlFor="nl" className="sr-only">Email address</label>
              <input id="nl" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className="min-w-0 flex-1 rounded-full bg-transparent px-4 outline-none" />
              <motion.button whileTap={{ scale: 0.93 }} className="rounded-full bg-brand px-5 py-2 font-bold text-white hover:bg-brand-dark">Join</motion.button></form>
            {msg && <p role="status" className={`mt-2 text-sm font-semibold ${msg.ok ? "text-green-300" : "text-red-300"}`}>{msg.text}</p>}</div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/50">© {new Date().getFullYear()} {store.name}</p>
      </div>
    </footer>);
}
