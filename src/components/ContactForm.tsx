"use client";
import { useState } from "react";
import { SITE } from "@/lib/site";

const EMPTY = { name: "", phone: "", email: "", message: "" };

/** Saves the message in the database, then offers WhatsApp for a faster answer. */
export default function ContactForm() {
  const [f, setF] = useState(EMPTY);
  const [busy, setBusy] = useState(false), [error, setError] = useState(""), [whatsapp, setWhatsapp] = useState("");
  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError(""); setWhatsapp("");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      if (!r.ok) throw new Error((await r.json().catch(() => null))?.error?.message);
      setWhatsapp(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hello NOVA, I'm ${f.name}. ${f.message}`)}`);
      setF(EMPTY);
    } catch (err) {
      setError((err instanceof Error && err.message) || "Your message was not sent. Please try again or call us.");
    }
    setBusy(false);
  }
  const input = "w-full rounded-2xl bg-white px-4 py-3 ring-1 ring-[#0b0b0b]/15 focus:outline-none focus:ring-2 focus:ring-[#ff6a13]";
  return (
    <form onSubmit={submit} className="space-y-4">
      <input required minLength={2} maxLength={80} autoComplete="name" className={input} aria-label="Your name" placeholder="Your name" value={f.name} onChange={set("name")} />
      <input required inputMode="tel" autoComplete="tel" className={input} aria-label="Phone number" placeholder="Phone number" value={f.phone} onChange={set("phone")} />
      <input type="email" maxLength={120} autoComplete="email" className={input} aria-label="Email (optional)" placeholder="Email (optional)" value={f.email} onChange={set("email")} />
      <textarea required maxLength={2000} rows={5} className={input} aria-label="Message" placeholder="How can we help?" value={f.message} onChange={set("message")} />
      <button disabled={busy} className="rounded-full bg-[#ff6a13] px-7 py-3.5 font-semibold text-[#0b0b0b] transition hover:bg-[#0b0b0b] hover:text-white disabled:opacity-60">{busy ? "Sending…" : "Send message"}</button>
      {error && <p role="alert" className="text-sm font-semibold text-red-700">{error}</p>}
      {whatsapp && <p role="status" className="text-sm font-semibold text-[#c2410c]">Thank you, we got your message. Need a faster answer? <a href={whatsapp} target="_blank" rel="noreferrer" className="underline">Send it on WhatsApp too</a></p>}
    </form>
  );
}
