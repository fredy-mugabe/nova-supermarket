import Counter from "./Counter";

export default function Stats({ items }: { items: { n: number; s?: string; l: string }[] }) {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-3xl bg-[#0b0b0b]/10 ring-1 ring-[#0b0b0b]/10 md:grid-cols-4">
      {items.map((i) => (
        <div key={i.l} className="bg-white px-6 py-8 text-center">
          <p className="font-display text-5xl font-extrabold text-[#c2410c] md:text-6xl"><Counter to={i.n} suffix={i.s} /></p>
          <p className="mt-1 text-sm text-[#111111]/70">{i.l}</p>
        </div>
      ))}
    </div>
  );
}
