import Reveal from "./Reveal";

export default function Section({ eyebrow, title, desc, dark, children }: {
  eyebrow: string; title: string; desc?: string; dark?: boolean; children: React.ReactNode;
}) {
  const body = (
    <div className="relative mx-auto max-w-6xl px-6">
      <Reveal>
        <p className={`mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#ffb347] ${dark ? "glass-dark" : "bg-[#0a0a0a]"}`}>
          <span className="h-2 w-2 rotate-45 bg-[#ff6a13]" />{eyebrow}
        </p>
        <h2 className="max-w-3xl font-display text-[clamp(2rem,5vw,3.6rem)] font-bold uppercase leading-[1]">{title}</h2>
        {desc && <p className={`mt-4 max-w-2xl text-lg ${dark ? "text-white/75" : "text-[#111111]/75"}`}>{desc}</p>}
      </Reveal>
      <div className="mt-12">{children}</div>
    </div>
  );
  return dark ? (
    <section className="aurora relative mt-24 overflow-hidden py-24 text-white">
      <div className="imigongo pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      {body}
    </section>
  ) : (
    <section className="pt-24">{body}</section>
  );
}
