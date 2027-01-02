import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSteps } from "@/components/sections/HomeSections";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = (await getContent()).processPage;
  return buildMetadata({ ...seo, path: "/process" });
}

export default async function ProcessPage() {
  const { processPage: page } = await getContent();
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        answer={page.intro}
        crumbs={[{ name: "Process", path: "/process" }]}
      />
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <ProcessSteps detailed />
        </div>
      </section>
      <section className="bg-cloud py-20 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="Getting started" title={page.onboardingTitle} intro={page.onboardingText} />
          <ol className="relative space-y-4 border-l-2 border-brand/20 pl-8">
            {page.onboarding.map((o) => (
              <li key={o.title} className="relative rounded-2xl border border-cloud-deep bg-white p-5">
                <span className="absolute top-6 -left-[41px] size-4 rounded-full border-4 border-cloud bg-brand" aria-hidden="true" />
                <h3 className="font-display font-semibold text-brand">{o.title}</h3>
                <p className="mt-1 text-night">{o.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-[2rem] leading-tight font-medium text-night sm:text-[2.4rem]">{page.faqTitle}</h2>
          <FaqAccordion faqs={page.faqs} />
        </div>
      </section>
      <CtaBand />
      <JsonLd data={webPageSchema({ path: "/process", name: page.seo.title, description: page.seo.description })} />
    </>
  );
}
