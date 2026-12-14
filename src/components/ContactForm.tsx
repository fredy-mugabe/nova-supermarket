"use client";
import { useState } from "react";
import { SITE } from "@/lib/site";

export default function ContactForm() {
  const [f, setF] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(`Hello NOVA, I'm ${f.name} (${f.phone}). ${f.message}`);
    window.open(`https://wa.me/${SITE.whatsapp}?text=${text}`, "_blank");
    setSent(true);
  };
  const input = "w-full rounded-2xl bg-white px-4 py-3 ring-1 ring-[#0b0b0b]/15 focus:outline-none focus:ring-2 focus:ring-[#ff6a13]";
  return (
    <form onSubmit={submit} className="space-y-4">
      <input required className={input} placeholder="Your name" value={f.name} onChange={set("name")} />
      <input required className={input} placeholder="Phone number" value={f.phone} onChange={set("phone")} />
      <textarea required rows={5} className={input} placeholder="How can we help?" value={f.message} onChange={set("message")} />
      <button className="rounded-full bg-[#ff6a13] px-7 py-3.5 font-semibold text-[#0b0b0b] transition hover:bg-[#0b0b0b] hover:text-white">Send on WhatsApp</button>
      {sent && <p className="text-sm font-semibold text-[#c2410c]">WhatsApp opened with your message. Press send there to finish.</p>}
    </form>
  );
}
