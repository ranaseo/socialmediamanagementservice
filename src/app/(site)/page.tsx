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
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = (await getContent()).home;
  return buildMetadata({ ...seo, path: "/", absoluteTitle: true });
}

export default async function HomePage() {
  const { home, pricing } = await getContent();
  const notes = [pricing.notes[0], pricing.notes.length > 1 ? pricing.notes.at(-1) : ""].filter(Boolean).join(" ");
  return (
    <>
      <Hero copy={home.hero} />
      <PlatformMarquee />
      {home.whatIs.show && <TrustSection copy={home.whatIs} />}
      {home.services.show && <ServicesFeature copy={home.services} />}
      {home.platforms.show && <PlatformBento copy={home.platforms} />}
      {home.mission.show && <MissionSection copy={home.mission} />}
      {home.portfolio.show && <PortfolioSection copy={home.portfolio} />}
      {home.process.show && <ProcessSection copy={home.process} />}
      {home.why.show && <WhyChoose copy={home.why} />}
      {home.comparison.show && <ComparisonSection copy={home.comparison} />}
      {home.industries.show && <IndustrySection copy={home.industries} />}

      {/* Pricing */}
      {home.pricing.show && <section className="py-20 sm:py-28" aria-labelledby="pricing-heading">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow={home.pricing.eyebrow}
            title={<span id="pricing-heading">{home.pricing.title}</span>}
            intro={home.pricing.intro}
          />
          <div className="mt-14">
            <PricingTable />
          </div>
          <div className="mt-5 flex flex-col items-start justify-between gap-6 rounded-[24px] bg-lime p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-2xl font-medium text-night">{home.pricing.customTitle}</h3>
              <p className="mt-2 text-night/75">{home.pricing.customText}</p>
            </div>
            <ButtonLink href="/contact?package=custom" arrow track="pricing_enquiry">
              Request a custom quote
            </ButtonLink>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-muted">
            {notes}
          </p>
        </div>
      </section>}

      <TestimonialsSection copy={home.commitments} />

      {/* FAQ */}
      {home.faq.show && <section className="py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading align="center" eyebrow={home.faq.eyebrow} title={home.faq.title} />
          <div className="mt-12 grid gap-4 lg:grid-cols-[0.8fr_1.6fr]">
            <div className="flex flex-col justify-between gap-10 rounded-[24px] bg-lime p-7 lg:sticky lg:top-28 lg:self-start">
              <LogoMark className="size-16" />
              <div>
                <h3 className="text-2xl font-medium text-night">{home.faq.helpTitle}</h3>
                <p className="mt-2 text-night/75">{home.faq.helpText}</p>
                <ButtonLink href="/contact" className="mt-6 w-full" track="consultation_click">
                  Contact us
                </ButtonLink>
                <ButtonLink href="/faqs" variant="ghost" className="mt-2 w-full" arrow>
                  More FAQs
                </ButtonLink>
              </div>
            </div>
            <FaqAccordion faqs={home.faq.faqs} />
          </div>
        </div>
      </section>}

      {home.blog.show && <ArticlesSection copy={home.blog} />}
      {home.finalCta.show && <FinalCta copy={home.finalCta} />}
      <JsonLd data={webPageSchema({ path: "/", name: home.seo.title, description: home.seo.description })} />
    </>
  );
}
