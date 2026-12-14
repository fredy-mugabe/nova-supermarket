"use client";
import { useState } from "react";
import { SITE } from "@/lib/site";

export default function OrderBar() {
  const [addr, setAddr] = useState("");
  const go = (mode: "delivery" | "pickup") => {
    const text = mode === "delivery"
      ? `Hello NOVA, I would like delivery. My address: ${addr || "(I will share my location)"}.`
      : "Hello NOVA, I would like to order for pick-up in store.";
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  };
  return (
    <div className="glass flex flex-col gap-3 rounded-[2rem] p-3 sm:flex-row sm:items-center sm:rounded-full sm:p-2.5 sm:pl-6">
      <label className="flex flex-1 items-center gap-3 px-3 sm:px-0">
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden><path fillRule="evenodd" fill="#ff6a13" d="M12 22s7-6.6 7-12a7 7 0 10-14 0c0 5.4 7 12 7 12zm0-9.2a2.8 2.8 0 110-5.6 2.8 2.8 0 010 5.6z" /></svg>
        <input value={addr} onChange={(e) => setAddr(e.target.value)} aria-label="Delivery address" placeholder="Enter your delivery address in Kigali…"
          className="w-full bg-transparent py-2 text-base text-white placeholder:text-white/65 focus:outline-none" />
      </label>
      <div className="flex items-center gap-2">
        <button onClick={() => go("delivery")} className="btn-orange flex-1 px-6 py-3.5 sm:flex-none">Delivery</button>
        <span className="text-sm text-white/65">or</span>
        <button onClick={() => go("pickup")} className="btn-glass flex-1 px-6 py-3.5 sm:flex-none">Pick-up</button>
      </div>
    </div>
  );
}
