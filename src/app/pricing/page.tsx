import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { PricingTable } from "@/components/sections/PricingTable";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { pricingNotes } from "@/data/pricing";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";

const title = "Social Media Marketing Packages & Pricing | Australia";
const description =
  "Social media management packages for Australian businesses: Starter, Growth and Premium. See what each includes and how much social media management costs.";

export const metadata: Metadata = buildMetadata({ title, description, path: "/pricing", absoluteTitle: true });

const addOns = [
  { name: "Social media advertising management", text: "Campaign setup, creative and optimisation. Ad spend paid directly to platforms." },
  { name: "Additional platforms", text: "Extend any package to Pinterest, YouTube or another platform." },
  { name: "Content shoot coordination", text: "Professional photography or video with Australian creators." },
  { name: "Strategy workshop", text: "A one-off strategy and training session for in-house teams." },
  { name: "Extended community management", text: "Weekend or extended-hours coverage for launches and busy seasons." },
  { name: "Reporting only", text: "Independent analytics and recommendations for in-house teams." },
];

const faqs = [
  {
    question: "How much does social media management cost?",
    answer:
      "The cost depends on the number of platforms, the amount and type of content (video costs more than graphics), community management coverage, advertising management and reporting depth. We provide a tailored quote after a free consultation, so you only pay for what you need.",
  },
  { question: "Is advertising spend included?", answer: "No. Ad spend is paid directly to Meta, TikTok, LinkedIn or Pinterest, so you keep full control and visibility. Our management fee covers the work." },
  { question: "Can I change packages later?", answer: "Yes. Many clients start with Starter or Growth and adjust as they see what works. Changes usually take effect from the next monthly cycle." },
  { question: "Are there setup fees?", answer: "Some engagements include a one-off onboarding fee for audits, strategy and profile optimisation. Any setup fee is shown clearly in your proposal." },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing & packages"
        title="Social media management packages for Australian businesses"
        answer="Our packages are Starter, Growth and Premium. Each one is tailored after a free consultation based on your platforms, content needs and goals. Prices are in AUD, advertising spend is separate and we never guarantee followers or sales."
        crumbs={[{ name: "Pricing", path: "/pricing" }]}
        cta={false}
      />
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <PricingTable />
          <ul className="mt-10 grid gap-3 text-sm text-muted sm:grid-cols-2">
            {pricingNotes.map((n) => (
              <li key={n} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-clay" aria-hidden="true" />
                {n}
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[var(--radius-lg)] bg-cloud p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-extrabold text-night">Need something different?</h2>
              <p className="mt-2 text-muted">We build custom scopes for multi-location businesses, campaigns and in-house team support.</p>
            </div>
            <ButtonLink href="/contact?package=custom" arrow track="pricing_enquiry">
              Request a Custom Quote
            </ButtonLink>
          </div>
        </div>
      </section>
      <section className="bg-cloud py-20 sm:py-24">
        <div className="container-site">
          <h2 className="text-[2rem] font-extrabold text-night sm:text-[2.4rem]">Optional add-ons</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {addOns.map((a) => (
              <li key={a.name} className="rounded-[var(--radius-md)] border border-cloud-deep bg-white p-6">
                <h3 className="font-bold text-night">{a.name}</h3>
                <p className="mt-2 text-[0.95rem] text-muted">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-[2rem] leading-tight font-extrabold text-night sm:text-[2.4rem]">Pricing FAQs</h2>
          <FaqAccordion faqs={faqs} />
        </div>
      </section>
      <CtaBand title="Get a quote that fits your business." cta="Request a Custom Quote" href="/contact?package=custom" />
      <JsonLd data={webPageSchema({ path: "/pricing", name: title, description })} />
    </>
  );
}
