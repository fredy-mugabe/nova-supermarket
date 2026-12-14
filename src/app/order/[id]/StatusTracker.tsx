"use client";
import { motion } from "framer-motion";
export default function StatusTracker({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="relative mt-8 flex justify-between" aria-label="Order progress">
      <div aria-hidden className="absolute left-4 right-4 top-4 h-1 rounded-full bg-white/15">
        <motion.div className="h-full rounded-full bg-brand" initial={{ width: 0 }} animate={{ width: `${(current / (steps.length - 1)) * 100}%` }} transition={{ duration: 1, ease: "easeOut", delay: 0.3 }} /></div>
      {steps.map((s, i) => (
        <li key={s} className="relative z-10 flex w-20 flex-col items-center gap-2 text-center text-xs font-semibold text-white" aria-current={i === current ? "step" : undefined}>
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 + i * 0.12 }}
            className={`flex h-8 w-8 items-center justify-center rounded-full font-bold ${i <= current ? "bg-brand text-white" : "bg-white/15 text-white/50"}`}>{i < current ? "✓" : i + 1}</motion.span>{s}</li>))}
    </ol>);
}
