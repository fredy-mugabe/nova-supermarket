import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import Steps from "@/components/Steps";
import FAQ from "@/components/FAQ";
import ContactForm from "@/components/ContactForm";
import { BarChart, ChartCard } from "@/components/Charts";
import { VISIT_HOURS } from "@/lib/data";
import { SITE } from "@/lib/site";
import Icon from "@/components/Icons";

export const metadata = { title: "Contact · NOVA Supermarket" };

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Say hello." desc="Questions, orders or feedback: send us a message and we’ll reply on WhatsApp." />

      <div className="mx-auto grid max-w-6xl gap-10 px-6 pt-14 md:grid-cols-2">
        <ContactForm />
        <div className="pattern-dots space-y-5 rounded-3xl bg-[#0b0b0b] p-8 text-white">
          {[["pin", "Visit us", SITE.address], ["clock", "Opening hours", SITE.hours], ["phone", "Call", SITE.phone], ["mail", "Email", SITE.email]].map(([e, t, d]) => (
            <div key={t} className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#ff6a13] text-[#0b0b0b]"><Icon name={e} className="h-6 w-6" /></span>
              <div><p className="text-sm text-[#ff6a13]">{t}</p><p className="text-lg font-medium">{d}</p></div>
            </div>
          ))}
        </div>
      </div>

      <Section eyebrow="Plan your visit" title="The best time to shop" desc="Quieter hours mean shorter queues. The orange bar is our busiest time.">
        <ChartCard title="Store traffic by hour" note="Relative number of shoppers through the day"><BarChart data={VISIT_HOURS} /></ChartCard>
      </Section>

      <Section dark eyebrow="What happens next" title="After you send your message">
        <Steps dark items={[
          { t: "We read it", d: "A team member reads your message within minutes during opening hours." },
          { t: "We reply", d: "You get an answer, a price in RWF or a delivery time on WhatsApp." },
          { t: "We deliver or you collect", d: "Pick up in store or we bring it to your door." },
        ]} />
      </Section>

      <Section eyebrow="Questions" title="Quick answers">
        <FAQ items={[
          { q: "How fast do you reply?", a: "Usually within minutes during opening hours." },
          { q: "Can I call instead?", a: "Yes, use the phone number above during opening hours." },
          { q: "Do you take group or business orders?", a: "Yes. Tell us what you need and we will quote you." },
          { q: "Where exactly are you?", a: "See the address above, and message us if you need directions." },
        ]} />
      </Section>
    </>
  );
}
