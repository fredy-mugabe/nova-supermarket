import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import Steps from "@/components/Steps";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icons";
import ProductsGrid from "@/components/ProductsGrid";
import { ChartCard, Donut, LineChart } from "@/components/Charts";
import { RICE } from "@/lib/data";
import { PRODUCTS, formatRWF } from "@/lib/site";

export const metadata = { title: "Products · NOVA Supermarket" };

const palette = ["#ff6a13", "#0b0b0b", "#ff9a5c", "#6b6b6b", "#cfcfcf", "#ffb98a"];

export default function Products() {
  const cats = Array.from(new Set(PRODUCTS.map((p) => p.category)));
  const total = PRODUCTS.reduce((a, p) => a + p.price, 0);
  const basket = cats.map((c, i) => ({
    l: c, c: palette[i % palette.length],
    v: Math.round((PRODUCTS.filter((p) => p.category === c).reduce((a, p) => a + p.price, 0) / total) * 100),
  }));
  return (
    <>
      <PageHero eyebrow="Products" title="Fresh on the shelf, priced in RWF." desc="Every item shows its price. Pick what you need and tap order, and we’ll confirm on WhatsApp." />

      <div className="mx-auto max-w-6xl px-6 pt-14"><ProductsGrid /></div>

      <Section eyebrow="How to order" title="Three taps from shelf to door">
        <Steps items={[
          { t: "Find it", d: "Use the category buttons or search to find your product." },
          { t: "Tap order", d: "WhatsApp opens with your item already written for you." },
          { t: "We confirm", d: "We reply with availability, your total in RWF and a time." },
        ]} />
      </Section>

      <Section dark eyebrow="Know your prices" title="Prices we explain, not hide"
        desc="Fresh produce prices move with the seasons. Here is how one everyday item changes, and what a basket with one of everything costs.">
        <div className="grid gap-5 md:grid-cols-2">
          <ChartCard title="Majura rice price watch" note="RWF per kg over eight weeks"><LineChart data={RICE.data} labels={RICE.labels} /></ChartCard>
          <ChartCard title={`Sample basket: ${formatRWF(total)}`} note="One of every product, split by category"><Donut data={basket} /></ChartCard>
        </div>
      </Section>

      <section className="mx-auto mt-20 grid max-w-6xl gap-5 px-6 md:grid-cols-3">
        {[["leaf", "Freshness check", "Produce and dairy are checked every morning and pulled if they are not at their best."],
          ["tag", "Clear tags", "The price you see is the price you pay. We show RWF on every item."],
          ["users", "Local first", "We buy from nearby farms whenever we can, so your money stays in the community."]].map(([e, t, d], i) => (
          <Reveal key={t} delay={i * 120}>
            <div className="h-full card rounded-3xl bg-white p-7 ring-1 ring-[#0b0b0b]/10"><span className="grid h-12 w-12 place-items-center rounded-xl bg-[#0b0b0b] text-[#ff6a13]"><Icon name={e} className="h-6 w-6" /></span>
              <h3 className="mt-3 font-display text-2xl font-bold">{t}</h3><p className="mt-2 text-[#111111]/70">{d}</p></div>
          </Reveal>
        ))}
      </section>

      <CTA title="Can’t find something?" desc="Ask us. We can often order it in within a few days." href="/contact" label="Message us" />
    </>
  );
}
