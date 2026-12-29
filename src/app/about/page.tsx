import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import Steps from "@/components/Steps";
import Stats from "@/components/Stats";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import Image from "next/image";
import founder from "./founder.jpg";
import Icon from "@/components/Icons";
import { ChartCard, Donut } from "@/components/Charts";
import { SOURCING } from "@/lib/data";
import { countProducts, getShelf } from "@/lib/shelf";

export const dynamic = "force-dynamic";

const day = [
  ["05:30", "Deliveries arrive", "Farm produce, milk and bread come in before the doors open."],
  ["07:00", "Doors open", "Shelves are full, prices are tagged, and the first customers walk in."],
  ["12:00", "Lunch rush", "Extra staff at the till and quick pickup orders are packed."],
  ["17:30", "Evening peak", "The busiest hour, when families shop on the way home."],
  ["21:00", "Close and restock", "We count stock, remove anything past its best and plan tomorrow’s order."],
];

export default async function About() {
  const shelf = (await getShelf()) ?? [];
  return (
    <>
      <PageHero eyebrow="About us" title="A neighbourhood store with big ambitions." desc="NOVA started with a simple idea: good food should be easy to find and honest in price." />

      <div className="mt-12 px-6">
        <Stats items={[{ n: countProducts(shelf), l: "products on the shelf" }, { n: 7, l: "days a week" }, { n: 14, s: "h", l: "open every day" }, { n: 3, l: "districts served" }]} />
      </div>

      <Section eyebrow="Meet the founder" title="UMUTESI Cynthia" desc="Founder of NOVA Supermarket">
        <div className="grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="relative mx-auto mb-10 w-full max-w-sm md:mb-0">
              <span className="absolute -bottom-4 -right-4 h-full w-full rounded-[2rem] bg-[#ff6a13]" aria-hidden />
              <span className="pattern-dots absolute -left-4 -top-4 h-28 w-28 rounded-3xl bg-[#0b0b0b]" aria-hidden />
              <div className="relative overflow-hidden rounded-[2rem] bg-[#0b0b0b] ring-1 ring-[#0b0b0b]/10">
                <Image src={founder} alt="UMUTESI Cynthia, founder of NOVA Supermarket" priority unoptimized sizes="(min-width: 768px) 384px, 90vw"
                  className="aspect-[4/5] w-full object-cover" style={{ objectPosition: "50% 12%" }} />
              </div>
              <div className="absolute -bottom-6 left-4 rounded-2xl bg-[#0b0b0b] px-5 py-3 text-white shadow-xl">
                <p className="font-display text-xl font-extrabold leading-tight">UMUTESI Cynthia</p>
                <p className="text-sm font-semibold text-[#ff6a13]">Founder, NOVA Supermarket</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="space-y-5 text-lg text-[#111111]/80">
              <p>UMUTESI Cynthia started NOVA Supermarket with one clear belief: everyone in Kigali deserves fresh food at honest prices, and shopping should feel welcoming, never stressful.</p>
              <p>She built NOVA around the people it serves. The store works with local farmers and trusted suppliers, shows every price in RWF, and stays open every day so families can count on it.</p>
              <p>Today she is leading NOVA into online ordering and home delivery, while keeping the same simple promise: quality you can see, prices you can trust, and a team that treats every customer like a neighbour.</p>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {[["leaf", "Fresh first"], ["tag", "Fair prices"], ["users", "Community"]].map(([i, t]) => (
                <li key={t} className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-[#0b0b0b]/10">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#0b0b0b] text-[#ff6a13]"><Icon name={i} className="h-5 w-5" /></span>
                  <span className="font-display font-bold">{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section eyebrow="Our story" title="Why NOVA exists">
        <div className="grid gap-8 md:grid-cols-2">
          <Reveal><p className="text-lg text-[#111111]/75">We work with local farmers and trusted suppliers to stock the things Kigali families buy every day, and we price them clearly in RWF.</p></Reveal>
          <Reveal delay={150}><p className="text-lg text-[#111111]/75">Today we are growing into a modern supermarket with online ordering, delivery and a team that knows your name.</p></Reveal>
        </div>
      </Section>

      <Section eyebrow="Farm to table" title="How food gets from the farm to you" desc="Every product follows the same path, with a quality check at each stop.">
        <Steps items={[
          { t: "Farm", d: "We buy produce from local farmers and suppliers we trust." },
          { t: "Sort and check", d: "Each delivery is weighed, sorted and inspected." },
          { t: "On the shelf", d: "Items are priced in RWF and displayed fresh." },
          { t: "Your table", d: "You shop in store or we deliver to your door." },
        ]} />
      </Section>

      <Section dark eyebrow="Inside the business" title="A day at NOVA" desc="Here is how our team runs a normal day, from the first delivery to the last customer.">
        <div className="grid items-start gap-10 md:grid-cols-2">
          <ol className="relative space-y-8 border-l-2 border-dashed border-white/25 pl-8">
            {day.map(([t, h, d], i) => (
              <li key={t} className="relative">
                <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full bg-[#ff6a13] ring-4 ring-[#0b0b0b]" />
                <Reveal delay={i * 100}>
                  <p className="font-display font-bold text-[#ff6a13]">{t}</p>
                  <h3 className="font-display text-2xl font-bold">{h}</h3>
                  <p className="text-white/70">{d}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <ChartCard title="Where our stock comes from" note="Share of products by source"><Donut data={SOURCING} /></ChartCard>
        </div>
      </Section>

      <section className="mx-auto mt-20 grid max-w-6xl gap-5 px-6 md:grid-cols-3">
        {[["Freshness", "We check produce and dairy every day and remove anything that isn’t at its best."], ["Fairness", "We keep prices honest and visible, in RWF."], ["Community", "We buy local when we can and hire from the neighbourhood."]].map(([t, d], i) => (
          <Reveal key={t} delay={i * 120}>
            <div className="h-full card rounded-3xl bg-white p-7 ring-1 ring-[#0b0b0b]/10 transition hover:-translate-y-1 hover:ring-[#ff6a13]">
              <h3 className="font-display text-2xl font-bold">{t}</h3><p className="mt-2 text-[#111111]/70">{d}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <CTA title="Come and meet the team." desc="Visit the store or send us a message. We’d love to hear from you." href="/contact" label="Contact us" />
    </>
  );
}
