import Reveal from "./Reveal";

export default function PageHero({ eyebrow, title, desc }: { eyebrow: string; title: string; desc: string }) {
  return (
    <section className="aurora relative pt-36 text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="imigongo absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <span className="orb absolute -right-20 top-10 h-72 w-72 rounded-full bg-[#ff6a13]/40 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-6xl px-6 pb-24">
        <Reveal>
          <p className="glass-dark mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#ffb347]">
            <span className="h-2 w-2 rotate-45 bg-[#ff6a13]" />{eyebrow}
          </p>
          <h1 className="max-w-4xl font-display text-[clamp(2.4rem,7vw,5rem)] font-bold uppercase leading-[0.95]">{title}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/75">{desc}</p>
        </Reveal>
      </div>
      <div className="mirror-band absolute inset-x-0 bottom-0" aria-hidden />
    </section>
  );
}
