import Link from "next/link";
import { SITE } from "@/lib/site";
import { rwf } from "@/lib/format";
import { categoryShare, countProducts, getShelf } from "@/lib/shelf";
import OpenNow from "@/components/OpenNow";
import Image from "next/image";
import HeroIllustration from "@/components/HeroIllustration";
import OrderBar from "@/components/OrderBar";
import Icon from "@/components/Icons";
import Marquee from "@/components/Marquee";
import ProductCard from "@/components/ProductCard";
import Stats from "@/components/Stats";
import Section from "@/components/Section";
import Steps from "@/components/Steps";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { BarChart, ChartCard, Donut } from "@/components/Charts";
import { DAYS } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const shelf = (await getShelf()) ?? [];
  // One product from each category, then fill up to four.
  const firsts = shelf.filter((p, i) => shelf.findIndex((x) => x.category === p.category) === i);
  const featured = [...firsts, ...shelf.filter((p) => !firsts.includes(p))].slice(0, 4);
  return (
    <>
      <section className="aurora relative pb-20 pt-32 text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div className="imigongo absolute inset-0 [mask-image:radial-gradient(70%_70%_at_70%_40%,black,transparent)]" />
          <span className="orb absolute -left-24 top-40 h-80 w-80 rounded-full bg-[#ff6a13]/30 blur-3xl" />
          <span className="orb orb2 absolute -right-16 bottom-10 h-72 w-72 rounded-full bg-[#ffb347]/20 blur-3xl" />
        </div>

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="text-center lg:text-left">
            <div className="fade-up flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <span className="glass inline-flex items-center gap-2 rounded-full py-1.5 pl-2 pr-4 text-xs font-bold uppercase tracking-[0.18em]">
                <Image src="/logo.png" alt="" width={1000} height={673} className="h-7 w-auto" />
                Online grocery delivery
              </span>
              <OpenNow />
            </div>
            <h1 className="mt-7 font-display text-[clamp(2.6rem,7.4vw,5.4rem)] font-bold uppercase leading-[0.95]">
              <span className="fade-up block" style={{ animationDelay: ".15s" }}>Fresh food.</span>
              <span className="fade-up text-grad block" style={{ animationDelay: ".3s" }}>Fair prices.</span>
              <span className="fade-up block" style={{ animationDelay: ".45s" }}>Fast to your door.</span>
            </h1>
            <p className="fade-up mx-auto mt-6 max-w-md text-lg text-white/80 lg:mx-0" style={{ animationDelay: ".6s" }}>
              Fresh groceries at fair prices in RWF. Order online, pick up in store or get delivery anywhere in Kigali.
            </p>
            <div className="fade-up mt-8 flex flex-wrap justify-center gap-3 lg:justify-start" style={{ animationDelay: ".75s" }}>
              <Link href="/products" className="btn-orange px-8 py-4">Order now</Link>
              <Link href="/services" className="btn-glass px-8 py-4">How it works</Link>
            </div>
            <ul className="fade-up mt-8 flex flex-wrap justify-center gap-2.5 text-sm font-semibold lg:justify-start" style={{ animationDelay: ".9s" }}>
              {[["truck", "Kigali delivery"], ["card", "Cash & mobile money"], ["leaf", "Fresh daily"]].map(([i, t]) => (
                <li key={t} className="glass flex items-center gap-2 rounded-full px-4 py-2"><Icon name={i} className="h-4 w-4 text-[#ffb347]" />{t}</li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto mb-14 w-full max-w-md">
            {[["left-0 top-6", "0s"], ["right-0 bottom-20", "1.5s"]].map(([pos, d], i) => {
              const p = featured[i];
              return p && (
                <div key={pos} className={`glass chip-bob absolute ${pos} z-10 hidden rounded-2xl px-4 py-2.5 sm:block`} style={{ animationDelay: d }}>
                  <p className="text-xs text-white/80">{p.name}</p>
                  <p className="font-display text-base font-extrabold text-[#ffb347]">{rwf(p.variants[0].price)}</p>
                </div>
              );
            })}
            <div className="mirror"><HeroIllustration /></div>
          </div>
        </div>

        <div className="fade-up relative mx-auto mt-4 w-full max-w-3xl px-6" style={{ animationDelay: "1s" }}>
          <OrderBar />
        </div>
      </section>

      <Marquee words={["Fresh", "Fair", "Fast", "Kigali", "Local"]} />


      <div className="mt-12 px-6">
        <Stats items={[
          { n: countProducts(shelf), l: "everyday products" },
          { n: 7, l: "days open every week" },
          { n: 14, s: "h", l: "open each day" },
          { n: 3, l: "Kigali districts delivered to" },
        ]} />
      </div>

      {featured.length > 0 && <section className="mx-auto max-w-6xl px-6 pt-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-4xl font-extrabold md:text-5xl">This week on our shelves</h2>
          <Link href="/products" className="text-sm font-bold text-[#c2410c] underline-offset-4 hover:underline">See all products</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {featured.map((p) => <ProductCard key={p.variants[0].id} p={p} />)}
        </div>
      </section>}

      <Section eyebrow="How it works" title="Shopping at NOVA takes four easy steps"
        desc="Whether you walk in or order from your phone, the flow is the same: simple, quick and clear.">
        <Steps items={[
          { t: "Choose", d: "Browse the shelves in store or the Products page online and see every price in RWF." },
          { t: "Order", d: "Add products to your basket and check out, or tell our team at the till what you need." },
          { t: "We pack", d: "Our team picks the freshest items and checks each one before it is bagged." },
          { t: "Pay and enjoy", d: "Pay with cash or mobile money in store, or when your delivery arrives." },
        ]} />
      </Section>

      <Section dark eyebrow="How the business runs" title="A supermarket that runs on fresh stock and good timing"
        desc="We plan our shelves around when you shop and what you buy most, so what you want is on the shelf.">
        <div className="grid gap-5 md:grid-cols-2">
          <ChartCard title="Busiest days" note="Relative store traffic, Monday to Sunday"><BarChart data={DAYS} /></ChartCard>
          {shelf.length > 0 && <ChartCard live title="What we stock" note="Share of products by category"><Donut data={categoryShare(shelf)} /></ChartCard>}
        </div>
      </Section>

      <section className="mx-auto mt-24 max-w-6xl px-6">
        <div className="grid gap-4 md:grid-cols-4 md:auto-rows-[minmax(11rem,auto)]">
          <Reveal className="md:col-span-2 md:row-span-2">
            <div className="aurora imigongo shine flex h-full min-h-[22rem] flex-col justify-end rounded-[2rem] p-8 text-white">
              <span className="mb-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#ff6a13] to-[#ff9a3c] text-[#0a0a0a]"><Icon name="leaf" className="h-7 w-7" /></span>
              <h3 className="mt-8 font-display text-3xl font-extrabold md:text-4xl">Picked fresh daily</h3>
              <p className="mt-2 max-w-sm text-white/80">Produce arrives every morning from local farms, so what you buy today was harvested close by.</p>
            </div>
          </Reveal>
          <Reveal delay={100} className="md:col-span-2">
            <div className="imigongo-orange shine h-full rounded-[2rem] bg-gradient-to-br from-[#ff6a13] to-[#ff9a3c] p-7 text-[#0a0a0a]">
              <Icon name="tag" className="h-7 w-7" />
              <h3 className="mt-4 font-display text-2xl font-extrabold">Prices you can see</h3>
              <p className="mt-1 font-medium text-[#0a0a0a]/85">Every item shows its price in RWF before you order. No surprises at the till.</p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="card h-full rounded-[2rem] bg-white p-6">
              <Icon name="truck" className="h-7 w-7 text-[#c2410c]" />
              <h3 className="mt-3 font-display text-xl font-extrabold">Order your way</h3>
              <p className="mt-1 text-sm text-[#111111]/75">Walk in, collect your online order, or get delivery in Kigali.</p>
            </div>
          </Reveal>
          <Reveal delay={300}>
            <div className="glass-dark shine h-full rounded-[2rem] bg-[#0a0a0a] p-6 text-white">
              <Icon name="clock" className="h-7 w-7 text-[#ffb347]" />
              <h3 className="mt-3 font-display text-xl font-extrabold">Open every day</h3>
              <p className="mt-1 text-sm text-white/80">{SITE.hours}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <CTA title="Hungry for fresh? Start your order." desc="Fill your basket, choose a time, and pay when you get it." href="/products" label="Browse products" />
    </>
  );
}
