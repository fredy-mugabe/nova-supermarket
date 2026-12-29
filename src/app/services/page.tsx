import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import Steps from "@/components/Steps";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icons";
import { BarChart, ChartCard, Donut } from "@/components/Charts";
import { ZONES } from "@/lib/data";
import { categoryShare, getShelf, getZones } from "@/lib/shelf";
import { rwf } from "@/lib/format";

export const dynamic = "force-dynamic";

const services = [
  { i: "cart", t: "In-store shopping", d: "Wide aisles, clear price tags and staff on hand to help you find things." },
  { i: "truck", t: "Home delivery", d: "Order online and we bring it to your door anywhere in Kigali." },
  { i: "box", t: "Pickup orders", d: "Order online, we pack it, and you collect it without queueing." },
  { i: "building", t: "Bulk and business orders", d: "Restaurants, schools and offices get wholesale quantities at better prices." },
  { i: "bread", t: "Fresh bakery", d: "Bread baked through the day, ready when you stop by." },
  { i: "card", t: "Easy payment", d: "Pay with cash or mobile money at the till or on delivery." },
];

export default async function Services() {
  const [shelf, zones] = await Promise.all([getShelf(), getZones()]);
  const fees = zones?.map((z) => `${z.name}: ${rwf(z.fee)}${z.freeAbove ? `, free from ${rwf(z.freeAbove)}` : ""}`).join(". ");
  return (
    <>
      <PageHero eyebrow="Services" title="Everything you need, your way." desc="From a single loaf to a full month’s shopping, here is how NOVA serves you and how each service works behind the scenes." />

      <Section eyebrow="What we offer" title="Six ways NOVA serves you">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.t} delay={i * 80}>
              <div className="group h-full card rounded-3xl bg-white p-7 ring-1 ring-[#0b0b0b]/10 transition duration-300 hover:-translate-y-1 hover:ring-[#ff6a13]">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#0b0b0b] text-white transition group-hover:rotate-6 group-hover:bg-[#ff6a13] group-hover:text-[#0b0b0b]"><Icon name={s.i} className="h-7 w-7" /></span>
                <h3 className="mt-4 font-display text-2xl font-bold">{s.t}</h3>
                <p className="mt-2 text-[#111111]/70">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section dark eyebrow="How delivery runs" title="From your basket to your door"
        desc="Every delivery follows the same five steps, so you always know what happens next.">
        <Steps dark items={[
          { t: "You order", d: "Fill your basket and check out." },
          { t: "We confirm", d: "You see your total in RWF and your delivery time straight away." },
          { t: "We pack", d: "Fresh items are picked and checked." },
          { t: "Rider leaves", d: "A rider takes your bags straight from the store." },
          { t: "You receive", d: "Check your items, then pay by cash or mobile money." },
        ]} />
      </Section>

      <Section eyebrow="By the numbers" title="Fast where it counts" desc="Delivery time depends on where you live. Here is what to expect, and what we stock.">
        <div className="grid gap-5 md:grid-cols-2">
          <ChartCard title="Average delivery time" note="Minutes, by area of Kigali"><BarChart data={ZONES} unit="m" /></ChartCard>
          {shelf && shelf.length > 0 && <ChartCard live title="What we stock" note="Share of products by category"><Donut data={categoryShare(shelf)} /></ChartCard>}
        </div>
      </Section>

      <Section eyebrow="Questions" title="Good to know">
        <FAQ items={[
          { q: "Is there a delivery fee?", a: fees ? `${fees}. Pickup is free.` : "Fees depend on your area. You see the exact amount at checkout before you order." },
          { q: "How do I pay?", a: "Cash or mobile money, in store or when your delivery arrives." },
          { q: "Can I order for my business?", a: "Yes. Message us with your list and we’ll quote bulk prices in RWF." },
          { q: "What if an item is out of stock?", a: "We message you first and offer a similar item or a refund for that line." },
        ]} />
      </Section>

      <CTA title="Not sure which service fits?" desc="Tell us what you need and we’ll suggest the easiest way." href="/contact" label="Talk to us" />
    </>
  );
}
