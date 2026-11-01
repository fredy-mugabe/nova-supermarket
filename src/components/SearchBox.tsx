"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
export default function SearchBox() {
  const router = useRouter(), sp = useSearchParams();
  const [v, setV] = useState(sp.get("q") ?? "");
  useEffect(() => {
    const t = setTimeout(() => {
      const n = new URLSearchParams(sp.toString());
      v ? n.set("q", v) : n.delete("q"); n.delete("page");
      if (n.toString() !== sp.toString()) router.replace(`/shop?${n}`);
    }, 350);
    return () => clearTimeout(t);
  }, [v]); // eslint-disable-line react-hooks/exhaustive-deps
  return (<><label htmlFor="shop-q" className="sr-only">Search products</label>
    <input id="shop-q" value={v} onChange={(e) => setV(e.target.value)} placeholder="Search products"
      className="w-full rounded-full bg-peach px-5 py-3 outline-none focus-visible:ring-2 focus-visible:ring-brand" /></>);
}
