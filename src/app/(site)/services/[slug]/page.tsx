import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContentBlocks, RelatedServices, RelatedIndustries } from "@/components/sections/Content";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema, webPageSchema } from "@/lib/schema";

/** Pages added in /admin after a deploy are sent as one complete document, not as a loading shell. */
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { services } = await getContent();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = (await getContent()).services.find((x) => x.slug === slug);
  if (!service) return {};
  return buildMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${service.slug}`,
    absoluteTitle: true,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = (await getContent()).services.find((x) => x.slug === slug);
  if (!service) notFound();
  const path = `/services/${service.slug}`;

  return (
    <>
      <PageHero
        eyebrow={service.name}
        title={service.h1}
        answer={service.answer}
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.shortName, path },
        ]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <div className="space-y-5 text-[1.1rem] leading-relaxed text-night">
              {service.intro.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            <div className="mt-4">
              <ContentBlocks blocks={service.sections} />
            </div>
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[20px] bg-cloud p-7">
              <h2 className="text-xl font-medium text-night">Who this service is for</h2>
              <ul className="mt-5 space-y-3.5">
                {service.whoFor.map((w) => (
                  <li key={w} className="flex gap-3 text-[0.97rem] leading-relaxed text-night">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                    {w}
                  </li>
                ))}
              </ul>
              <div className="mt-7 border-t border-cloud-deep pt-6">
                <p className="text-sm font-semibold text-night">Popular with</p>
                <div className="mt-3">
                  <RelatedIndustries slugs={service.industries} />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {service.deliverables.length > 0 && <section className="on-dark bg-night py-20 text-white sm:py-24">
        <div className="container-site">
          <p className="eyebrow text-cloud/70">
            What’s included
          </p>
          <h2 className="mt-4 max-w-3xl text-[2rem] leading-tight font-medium sm:text-[2.6rem]">What you get with {service.shortName}</h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((d, i) => (
              <li key={d.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <span className="font-display text-sm font-medium text-cloud/60 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-semibold">{d.title}</h3>
                <p className="mt-2 text-[0.96rem] leading-relaxed text-cloud/75">{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>}

      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-[2rem] leading-tight font-medium text-night sm:text-[2.4rem]">{service.shortName} FAQs</h2>
          <FaqAccordion faqs={service.faqs} />
        </div>
      </section>

      <section className="bg-cloud py-20 sm:py-24">
        <div className="container-site">
          <RelatedServices slugs={service.related} title="Services that work well together" />
        </div>
      </section>

      <CtaBand
        title={`Talk to us about ${service.shortName}.`}
        text="Tell us about your business and goals. We will recommend a practical scope and give you a clear quote."
      />
      <JsonLd data={[webPageSchema({ path, name: service.seo.title, description: service.seo.description }), serviceSchema(service, path)]} />
    </>
  );
}
