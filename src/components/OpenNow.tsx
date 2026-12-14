"use client";
import { useEffect, useState } from "react";

const OPEN = 7, CLOSE = 21; // keep in sync with SITE.hours (Kigali time)

export default function OpenNow() {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const calc = () => {
      const h = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: "Africa/Kigali" }).format(new Date()));
      setOpen(h >= OPEN && h < CLOSE);
    };
    calc();
    const id = setInterval(calc, 60000);
    return () => clearInterval(id);
  }, []);
  if (open === null) return <span className="inline-block h-9" />;
  return (
    <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
      <span className="relative flex h-2.5 w-2.5">
        {open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-75" />}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${open ? "bg-[#22c55e]" : "bg-white/40"}`} />
      </span>
      {open ? `Open now · until ${CLOSE}:00` : `Closed now · opens ${OPEN}:00`}
    </span>
  );
}
