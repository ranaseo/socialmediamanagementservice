import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import Link from "next/link";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = (await getContent()).faqsPage;
  return buildMetadata({ ...seo, path: "/faqs" });
}

export default async function FaqsPage() {
  const { faqsPage: page, services, faqs } = await getContent();
  const platformFaqs = ["facebook-management", "instagram-management", "linkedin-management", "tiktok-management"]
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s) => s !== undefined && s.faqs.length > 0)
    .map((s) => ({ service: s!, faq: s!.faqs[0] }));
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        crumbs={[{ name: "FAQs", path: "/faqs" }]}
        cta={false}
      />
      <section className="py-16 sm:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_2fr]">
          <h2 className="text-[1.8rem] leading-tight font-medium text-night">About social media management</h2>
          <FaqAccordion faqs={faqs} />
        </div>
      </section>
      {platformFaqs.length > 0 && <section className="bg-cloud py-16 sm:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_2fr]">
          <h2 className="text-[1.8rem] leading-tight font-medium text-night">Platform questions</h2>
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
      </section>}
      <CtaBand title="Still have questions?" text="Book a free consultation and ask us anything about social media for your business." />
      <JsonLd data={webPageSchema({ path: "/faqs", name: page.seo.title, description: page.seo.description })} />
    </>
  );
}
