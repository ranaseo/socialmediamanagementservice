import type { Metadata } from "next";
import { generalFaqs } from "@/data/faqs";
import { services } from "@/data/services";
import { PageHero } from "@/components/sections/PageHero";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import Link from "next/link";

const title = "Social Media Management FAQs";
const description =
  "Answers to common questions about social media management in Australia: what it is, what it costs, which platforms to use and how working with us works.";

export const metadata: Metadata = buildMetadata({ title, description, path: "/faqs" });

export default function FaqsPage() {
  const platformFaqs = ["facebook-management", "instagram-management", "linkedin-management", "tiktok-management"]
    .map((slug) => services.find((s) => s.slug === slug)!)
    .map((s) => ({ service: s, faq: s.faqs[0] }));
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Frequently asked questions about social media management"
        intro="Clear answers to the questions Australian businesses ask most. Can’t find what you need? Ask us directly."
        crumbs={[{ name: "FAQs", path: "/faqs" }]}
        cta={false}
      />
      <section className="py-16 sm:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_2fr]">
          <h2 className="text-[1.8rem] leading-tight font-extrabold text-night">About social media management</h2>
          <FaqAccordion faqs={generalFaqs} />
        </div>
      </section>
      <section className="bg-cloud py-16 sm:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_2fr]">
          <h2 className="text-[1.8rem] leading-tight font-extrabold text-night">Platform questions</h2>
          <div>
            <FaqAccordion faqs={platformFaqs.map((p) => p.faq)} schema={false} />
            <p className="mt-6 text-sm text-muted">
              More platform answers:{" "}
              {platformFaqs.map((p, i) => (
                <span key={p.service.slug}>
                  <Link href={`/services/${p.service.slug}`} className="text-brand underline underline-offset-2">
                    {p.service.shortName}
                  </Link>
                  {i < platformFaqs.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>
      <CtaBand title="Still have questions?" text="Book a free consultation and ask us anything about social media for your business." />
      <JsonLd data={webPageSchema({ path: "/faqs", name: title, description, })} />
    </>
  );
}
