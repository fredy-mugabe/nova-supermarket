import Link from "next/link";

export default function CTA({ title, desc, href, label }: { title: string; desc: string; href: string; label: string }) {
  return (
    <section className="mx-auto mt-28 max-w-6xl px-6">
      <div className="imigongo-orange shine relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#ff6a13] to-[#ff9a3c] px-8 py-12 md:px-14 md:py-16">
        <span className="float absolute -right-16 -top-16 h-64 w-64 rounded-full border-[28px] border-[#0a0a0a]/15" aria-hidden />
        <h2 className="relative max-w-2xl font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold uppercase leading-[1] text-[#0a0a0a]">{title}</h2>
        <p className="relative mt-4 max-w-lg text-lg font-medium text-[#0a0a0a]/80">{desc}</p>
        <Link href={href} className="relative mt-8 inline-block rounded-full bg-[#0a0a0a] px-8 py-4 font-bold text-white transition hover:scale-105">{label}</Link>
      </div>
    </section>
  );
}
