"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
function nextMonday() { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + (((8 - d.getDay()) % 7) || 7)); return +d; }
export default function Countdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => { const t = nextMonday(), tick = () => setLeft(Math.max(0, t - Date.now())); tick(); const i = setInterval(tick, 1000); return () => clearInterval(i); }, []);
  const s = left == null ? null : Math.floor(left / 1000);
  const parts = s == null ? null : [["days", Math.floor(s / 86400)], ["hrs", Math.floor(s / 3600) % 24], ["min", Math.floor(s / 60) % 60], ["sec", s % 60]] as const;
  return (
    <div role="timer" aria-label="Time until new weekly offers" className="flex gap-2">
      {(parts ?? [["days", 0], ["hrs", 0], ["min", 0], ["sec", 0]] as const).map(([label, n]) => (
        <div key={label} className="w-16 rounded-2xl bg-white p-2 text-center shadow-soft">
          <div className="relative h-8 overflow-hidden font-display text-2xl font-extrabold tabular-nums text-brand-dark">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={String(n)} className="block" initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.25 }}>
                {parts ? String(n).padStart(2, "0") : "--"}</motion.span></AnimatePresence></div>
          <div className="text-xs text-ink-muted">{label}</div>
        </div>))}
    </div>);
}
