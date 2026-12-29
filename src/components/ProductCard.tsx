"use client";
import { useRef, useState } from "react";
import { Choice, Product, SITE, formatRWF } from "@/lib/site";
import ProductImage from "./ProductImage";
import ProductArt from "./ProductArt";

// Button text for a choice, e.g. "Apple 500 ml" when the choice has its own size.
// A size-only choice (name "5 L", size "5 L") just shows "5 L".
const label = (c: Choice) => (c.unit && c.unit !== c.name ? `${c.name} ${c.unit}` : c.name);

export default function ProductCard({ p }: { p: Product }) {
  const choices = p.options?.values ?? [];
  const [index, setIndex] = useState(0); // which choice is picked (the first one to start with)
  const choice = choices[index];
  const unit = choice?.unit ?? p.unit;
  const price = choice?.price ?? p.price;

  // When at least two choices have photos, show them as slides. A choice without a photo shows a drawing.
  const slider = choices.filter((c) => c.image).length > 1;
  const go = (step: number) => setIndex((i) => (i + step + choices.length) % choices.length);
  const touchX = useRef(0);

  const item = choice && choice.name !== choice.unit ? `${p.name}, ${choice.name}` : p.name;
  const msg = encodeURIComponent(`Hello NOVA, I would like to order: ${item} (${unit}).`);

  return (
    <article className="group flex flex-col overflow-hidden card rounded-3xl bg-white ring-1 ring-[#0b0b0b]/10 transition duration-300 hover:-translate-y-1 hover:ring-[#ff6a13]">
      <div className="relative aspect-square overflow-hidden bg-[#f1f1ee]">
        {slider ? (
          <div
            className="h-full"
            onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              const moved = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(moved) > 40) go(moved < 0 ? 1 : -1); // swipe left = next photo
            }}
          >
            {/* All photos sit side by side; moving the strip shows one at a time. */}
            <div className="flex h-full transition-transform duration-500 ease-out" style={{ transform: `translateX(-${index * 100}%)` }}>
              {choices.map((c, i) => c.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={c.image} alt={`${p.name}, ${label(c)}`} loading="lazy" aria-hidden={i !== index}
                  className="h-full w-full shrink-0 bg-white object-contain p-2" />
              ) : (
                <div key={i} aria-label={`${p.name}, ${label(c)}`} aria-hidden={i !== index}
                  className="pattern-stripes grid h-full w-full shrink-0 place-items-center bg-[#1a1a1a]">
                  <ProductArt id={p.id} className="h-[88%] w-[88%]" />
                </div>
              ))}
            </div>
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo"
              className="absolute left-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-[#0b0b0b]/70 text-lg text-white hover:bg-[#ff6a13]">‹</button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo"
              className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-[#0b0b0b]/70 text-lg text-white hover:bg-[#ff6a13]">›</button>
            <div className="absolute bottom-3 right-3 flex gap-1" aria-hidden>
              {choices.map((_, i) => <span key={i} className={`h-1.5 rounded-full transition-all ${i === index ? "w-4 bg-[#ff6a13]" : "w-1.5 bg-[#0b0b0b]/30"}`} />)}
            </div>
          </div>
        ) : (
          <ProductImage p={p} className="h-full w-full text-5xl transition duration-500 group-hover:scale-105" />
        )}
        <span className="absolute bottom-3 left-3 -rotate-2 rounded-md bg-[#ff6a13] px-3 py-1 font-display text-base font-extrabold text-[#0b0b0b] shadow-md sm:text-lg">
          {formatRWF(price)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="font-display text-lg font-bold leading-tight text-[#111111] sm:text-xl">{p.name}</h3>
        <p className="text-xs text-[#111111]/60 sm:text-sm">{unit} · {p.category}</p>
        {p.options && (
          <div role="radiogroup" aria-label={`${p.options.label} for ${p.name}`} className="mt-3">
            <p className="text-xs font-semibold text-[#111111]/70">{p.options.label}</p>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {choices.map((c, i) => (
                <button
                  key={i} type="button" role="radio" aria-checked={index === i} onClick={() => setIndex(i)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    index === i ? "bg-[#ff6a13] text-[#0b0b0b]" : "bg-[#f1f1ee] text-[#111111] hover:ring-1 hover:ring-[#ff6a13]"
                  }`}
                >
                  {label(c)}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="mt-auto pt-3 sm:pt-4">
          <a
            href={`https://wa.me/${SITE.whatsapp}?text=${msg}`}
            target="_blank" rel="noreferrer"
            className="block rounded-full bg-[#0b0b0b] px-3 py-3 text-center text-xs font-semibold sm:px-4 sm:text-sm text-white transition hover:bg-[#ff6a13] hover:text-[#0b0b0b]"
          >
            <span className="sm:hidden">Order</span><span className="hidden sm:inline">Order on WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
