export default function FAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {items.map((i) => (
        <details key={i.q} className="card group rounded-2xl bg-white p-5 ring-1 ring-[#0b0b0b]/10 transition open:ring-[#ff6a13]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-bold [&::-webkit-details-marker]:hidden">
            {i.q}
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#0b0b0b] text-white transition group-open:rotate-45 group-open:bg-[#ff6a13]">+</span>
          </summary>
          <p className="mt-3 text-[#111111]/70">{i.a}</p>
        </details>
      ))}
    </div>
  );
}
