import Reveal from "./Reveal";

const COLS: Record<number, string> = { 3: "md:grid-cols-3", 4: "md:grid-cols-4", 5: "md:grid-cols-5" };

export default function Steps({ items, dark }: { items: { t: string; d: string }[]; dark?: boolean }) {
  return (
    <ol className={`grid gap-8 ${COLS[items.length] ?? "md:grid-cols-4"}`}>
      {items.map((s, i) => (
        <li key={s.t}>
          <Reveal delay={i * 120}>
            <div className="flex items-center gap-3">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#ff6a13] font-display text-2xl font-extrabold text-[#0b0b0b]">{i + 1}</span>
              {i < items.length - 1 && <span className={`hidden h-px flex-1 border-t-2 border-dashed md:block ${dark ? "border-white/30" : "border-[#0b0b0b]/25"}`} />}
            </div>
            <h3 className="mt-4 font-display text-2xl font-bold">{s.t}</h3>
            <p className={`mt-1 ${dark ? "text-white/70" : "text-[#111111]/70"}`}>{s.d}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
