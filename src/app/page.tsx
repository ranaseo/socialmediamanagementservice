import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import {
  TrustSection,
  WhyChoose,
  ProcessSection,
  IndustrySection,
  PortfolioSection,
  TestimonialsSection,
} from "@/components/sections/HomeSections";
import { PricingTable } from "@/components/sections/PricingTable";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { PlatformMarquee, PlatformBento, ServicesFeature, MissionSection, ComparisonSection, ArticlesSection, FinalCta } from "@/components/sections/HomeExtras";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeFaqs } from "@/data/faqs";
import { pricingNotes } from "@/data/pricing";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";

const title = "Social Media Management Service for Australian Businesses";
const description =
  "A done-for-you social media management service for Australian businesses: strategy, content, publishing, community management and plain-English reports.";

export const metadata: Metadata = buildMetadata({ title, description, path: "/", absoluteTitle: true });

export default function HomePage() {
  return (
    <>
      <Hero />
      <PlatformMarquee />
      <TrustSection />
      <ServicesFeature />
      <PlatformBento />
      <MissionSection />
      <PortfolioSection />
      <ProcessSection />
      <WhyChoose />
      <ComparisonSection />
      <IndustrySection />

      {/* Pricing */}
      <section className="py-20 sm:py-28" aria-labelledby="pricing-heading">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="Pricing"
            title={<span id="pricing-heading">Social media management service pricing</span>}
            intro="Three starting points, each tailored after a free consultation. Ad spend is always separate and paid directly to the platforms."
          />
          <div className="mt-14">
            <PricingTable />
          </div>
          <div className="mt-5 flex flex-col items-start justify-between gap-6 rounded-[24px] bg-lime p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-2xl font-medium text-night">Custom plan</h3>
              <p className="mt-2 text-night/75">Multi-location businesses, campaigns or support for an in-house team. We will scope it with you.</p>
            </div>
            <ButtonLink href="/contact?package=custom" arrow track="pricing_enquiry">
              Request a custom quote
            </ButtonLink>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-muted">
            {pricingNotes[0]} {pricingNotes[3]}
          </p>
        </div>
      </section>

      <TestimonialsSection />

      {/* FAQ */}
      <section className="py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading align="center" eyebrow="FAQs" title="Social media management service FAQs" />
          <div className="mt-12 grid gap-4 lg:grid-cols-[0.8fr_1.6fr]">
            <div className="flex flex-col justify-between gap-10 rounded-[24px] bg-lime p-7 lg:sticky lg:top-28 lg:self-start">
              <LogoMark className="size-16" />
              <div>
                <h3 className="text-2xl font-medium text-night">Still have questions?</h3>
                <p className="mt-2 text-night/75">Ask us anything about scope, platforms or pricing, and a person from our team will reply.</p>
                <ButtonLink href="/contact" className="mt-6 w-full" track="consultation_click">
                  Contact us
                </ButtonLink>
                <ButtonLink href="/faqs" variant="ghost" className="mt-2 w-full" arrow>
                  More FAQs
                </ButtonLink>
              </div>
            </div>
            <FaqAccordion faqs={homeFaqs} />
          </div>
        </div>
      </section>

      <ArticlesSection />
      <FinalCta />
      <JsonLd data={webPageSchema({ path: "/", name: title, description })} />
    </>
  );
}
