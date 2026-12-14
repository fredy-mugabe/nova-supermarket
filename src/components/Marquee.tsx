export default function Marquee({ words }: { words: string[] }) {
  const row = [...words, ...words];
  return (
    <div aria-hidden className="overflow-hidden border-y border-white/10 bg-[#0a0a0a] py-5">
      <div className="marq flex w-max items-center gap-8 font-display text-5xl font-extrabold uppercase md:text-7xl">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className={i % 2 ? "text-grad" : "text-outline"}>{w}</span>
            <span className="h-3 w-3 rotate-45 bg-[#ff6a13]" />
          </span>
        ))}
      </div>
    </div>
  );
}
