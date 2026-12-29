"use client";
import { useEffect } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useCart } from "@/lib/cart-store";
function Toaster() {
  const toast = useCart((s) => s.toast), dismiss = useCart((s) => s.dismiss);
  useEffect(() => { if (!toast) return; const t = setTimeout(dismiss, 2400); return () => clearTimeout(t); }, [toast, dismiss]);
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 md:bottom-6 flex justify-center px-4">
      <AnimatePresence>{toast && (
        <motion.p key={toast} initial={{ y: 40, opacity: 0, scale: 0.9 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 20, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }} className="rounded-full bg-[#0b0b0b] ring-1 ring-white/20 px-5 py-3 text-sm font-semibold text-white shadow-soft">
          <span aria-hidden className="mr-2">🧺</span>{toast}</motion.p>)}</AnimatePresence>
    </div>);
}
export default function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}<Toaster /></MotionConfig>;
}
