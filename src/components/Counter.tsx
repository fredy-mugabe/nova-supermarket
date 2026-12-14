"use client";
import { useEffect, useState } from "react";
import { useInView } from "@/lib/useInView";

export default function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [ref, seen] = useInView<HTMLSpanElement>();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let t0: number | undefined;
    const step = (t: number) => {
      if (t0 === undefined) t0 = t;
      const k = Math.min((t - t0) / 1400, 1);
      setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [seen, to]);
  return <span ref={ref}>{n.toLocaleString("en-US")}{suffix}</span>;
}
