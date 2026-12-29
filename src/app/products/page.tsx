import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import Steps from "@/components/Steps";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icons";
import ProductsGrid from "@/components/ProductsGrid";
import { BarChart, ChartCard, Donut } from "@/components/Charts";
import { categoryShare, countProducts, getShelf, getZones } from "@/lib/shelf";

export const metadata = { title: "Products · NOVA Supermarket" };

export const dynamic = "force-dynamic";

export default async function Products({ searchParams }: { searchParams: { q?: string | string[] } }) {
  const [shelf, zones] = await Promise.all([getShelf(), getZones()]);
  const search = typeof searchParams.q === "string" ? searchParams.q.slice(0, 80) : "";
  return (
    <>
      <PageHero eyebrow="Products" title="Fresh on the shelf, priced in RWF." desc="Every item shows its price. Add what you need to your basket and check out in a minute." />

      <div className="mx-auto max-w-6xl px-6 pt-14">
        {shelf ? <ProductsGrid key={search} products={shelf} search={search} />
          : <p role="alert" className="py-16 text-center text-[#111111]/70">We can’t show our products right now. Please refresh the page in a minute, or call us.</p>}
      </div>

      <Section eyebrow="How to order" title="Three steps from shelf to door">
        <Steps items={[
          { t: "Find it", d: "Use the category buttons or search to find your product." },
          { t: "Add to basket", d: "Pick your flavour or size and tap Add to basket. Your total adds up as you shop." },
          { t: "Check out", d: "Choose delivery or pickup and a time, then pay with cash when you get it." },
        ]} />
      </Section>

      {shelf && shelf.length > 0 && zones && zones.length > 0 && <Section dark eyebrow="Good to know" title="Prices we explain, not hide"
        desc="What we stock today, and what delivery costs in your area.">
        <div className="grid gap-5 md:grid-cols-2">
          <ChartCard live title="Delivery fee by area" note="In RWF. Free above a set order total"><BarChart data={zones.map((z) => ({ l: z.name, v: z.fee }))} /></ChartCard>
          <ChartCard live title={`${countProducts(shelf)} products in store`} note="Share of products by category"><Donut data={categoryShare(shelf)} /></ChartCard>
        </div>
      </Section>}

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
