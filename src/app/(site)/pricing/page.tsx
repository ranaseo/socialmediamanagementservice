import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { PricingTable } from "@/components/sections/PricingTable";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = (await getContent()).pricingPage;
  return buildMetadata({ ...seo, path: "/pricing", absoluteTitle: true });
}

export default async function PricingPage() {
  const { pricingPage: page, pricing } = await getContent();
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        answer={page.intro}
        crumbs={[{ name: "Pricing", path: "/pricing" }]}
        cta={false}
      />
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <PricingTable />
          <ul className="mt-10 grid gap-3 text-sm text-muted sm:grid-cols-2">
            {pricing.notes.map((n) => (
              <li key={n} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-night/30" aria-hidden="true" />
                {n}
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[20px] bg-cloud p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-medium text-night">{page.customTitle}</h2>
              <p className="mt-2 text-muted">{page.customText}</p>
            </div>
            <ButtonLink href="/contact?package=custom" arrow track="pricing_enquiry">
              Request a Custom Quote
            </ButtonLink>
          </div>
        </div>
      </section>
      <section className="bg-cloud py-20 sm:py-24">
        <div className="container-site">
          <h2 className="text-[2rem] font-medium text-night sm:text-[2.4rem]">{page.addOnsTitle}</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.addOns.map((a) => (
              <li key={a.title} className="rounded-2xl border border-cloud-deep bg-white p-6">
                <h3 className="font-semibold text-night">{a.title}</h3>
                <p className="mt-2 text-[0.95rem] text-muted">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-[2rem] leading-tight font-medium text-night sm:text-[2.4rem]">{page.faqTitle}</h2>
          <FaqAccordion faqs={page.faqs} />
        </div>
      </section>
      <CtaBand {...page.cta} cta="Request a Custom Quote" href="/contact?package=custom" />
      <JsonLd data={webPageSchema({ path: "/pricing", name: page.seo.title, description: page.seo.description })} />
    </>
  );
}
