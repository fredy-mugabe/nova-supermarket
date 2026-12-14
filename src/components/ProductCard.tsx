import { Product, SITE, formatRWF } from "@/lib/site";
import ProductImage from "./ProductImage";

export default function ProductCard({ p }: { p: Product }) {
  const msg = encodeURIComponent(`Hello NOVA, I would like to order: ${p.name} (${p.unit}).`);
  return (
    <article className="group flex flex-col overflow-hidden card rounded-3xl bg-white ring-1 ring-[#0b0b0b]/10 transition duration-300 hover:-translate-y-1 hover:ring-[#ff6a13]">
      <div className="relative aspect-square overflow-hidden bg-[#f1f1ee]">
        <ProductImage p={p} className="h-full w-full text-5xl transition duration-500 group-hover:scale-105" />
        <span className="absolute bottom-3 left-3 -rotate-2 rounded-md bg-[#ff6a13] px-3 py-1 font-display text-base font-extrabold text-[#0b0b0b] shadow-md sm:text-lg">
          {formatRWF(p.price)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="font-display text-lg font-bold leading-tight text-[#111111] sm:text-xl">{p.name}</h3>
        <p className="text-xs text-[#111111]/60 sm:text-sm">{p.unit} · {p.category}</p>
        <a
          href={`https://wa.me/${SITE.whatsapp}?text=${msg}`}
          target="_blank" rel="noreferrer"
          className="mt-3 rounded-full bg-[#0b0b0b] px-3 py-3 text-center text-xs font-semibold sm:mt-4 sm:px-4 sm:text-sm text-white transition hover:bg-[#ff6a13] hover:text-[#0b0b0b]"
        >
          <span className="sm:hidden">Order</span><span className="hidden sm:inline">Order on WhatsApp</span>
        </a>
      </div>
    </article>
  );
}
