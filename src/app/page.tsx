import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import {
  TrustSection,
  WhyChoose,
  PlatformGrid,
  ProcessSection,
  IndustrySection,
  PortfolioSection,
  TestimonialsSection,
} from "@/components/sections/HomeSections";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { PricingTable } from "@/components/sections/PricingTable";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { featuredServices } from "@/data/services";
import { homeFaqs } from "@/data/faqs";
import { pricingNotes } from "@/data/pricing";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";

const title = "Social Media Management Service | Australian Agency";
const description =
  "Social media management service for Australian businesses: strategy, content creation, publishing, ads and reporting. Book a free consultation.";

export const metadata: Metadata = buildMetadata({ title, description, path: "/", absoluteTitle: true });

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustSection />

      {/* Section 3: Services overview */}
      <section className="py-20 sm:py-28" aria-labelledby="services-heading">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="eyebrow">
                <span className="inline-block size-2 rounded-full bg-clay" aria-hidden="true" />
                Our services
              </p>
              <h2 id="services-heading" className="mt-4 text-[2rem] leading-[1.08] font-extrabold text-night sm:text-[2.6rem] lg:text-[3rem]">
                Everything your social media needs, under one roof.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                Choose full social media management or the specific services you need. Every engagement starts with a strategy and ends with a clear report.
              </p>
            </div>
            <ButtonLink href="/services" variant="ghost" arrow>
              All 14 services
            </ButtonLink>
          </div>
          <div className="mt-14">
            <ServicesGrid items={featuredServices} />
          </div>
        </div>
      </section>

      <WhyChoose />
      <PlatformGrid />
      <ProcessSection />
      <IndustrySection />
      <PortfolioSection />

      {/* Section 9: Pricing */}
      <section className="bg-white pb-20 sm:pb-28" aria-labelledby="pricing-heading">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-8 border-t border-line pt-20 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Pricing & packages"
              title={<span id="pricing-heading">Packages that grow with your business.</span>}
              intro="Three starting points, each tailored after a free consultation. Ad spend is always separate and paid directly to the platforms."
            />
            <ButtonLink href="/contact?package=custom" arrow track="pricing_enquiry">
              Request a Custom Quote
            </ButtonLink>
          </div>
          <div className="mt-14">
            <PricingTable />
          </div>
          <p className="mt-6 text-sm text-muted">{pricingNotes[0]} {pricingNotes[3]}</p>
        </div>
      </section>

      <TestimonialsSection />

      {/* Section 11: FAQ */}
      <section className="py-20 sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading eyebrow="FAQs" title="Social media management, answered." intro="Straight answers to the questions Australian business owners ask us most." />
            <div className="mt-8">
              <ButtonLink href="/faqs" variant="secondary" arrow>
                More FAQs
              </ButtonLink>
            </div>
          </div>
          <FaqAccordion faqs={homeFaqs} />
        </div>
      </section>

      <CtaBand />
      <JsonLd data={webPageSchema({ path: "/", name: title, description })} />
    </>
  );
}
