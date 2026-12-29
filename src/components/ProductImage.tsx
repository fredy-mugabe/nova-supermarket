"use client";
import { useState } from "react";
import { Product } from "@/lib/site";
import ProductArt from "./ProductArt";

export default function ProductImage({ p, className = "" }: { p: Product; className?: string }) {
  const [broken, setBroken] = useState(!p.image);
  if (broken)
    return (
      <div className={`pattern-stripes grid place-items-center bg-[#1a1a1a] ${className}`} aria-label={p.name}>
        <ProductArt id={p.id} className="h-[88%] w-[88%]" />
      </div>
    );
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={p.image} alt={p.name} loading="lazy" onError={() => setBroken(true)} className={`bg-white object-contain p-2 ${className}`} />
  );
}
