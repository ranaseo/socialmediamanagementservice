import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Lightbulb } from "lucide-react";
import { industries, getIndustry } from "@/data/industries";
import { platforms } from "@/data/platforms";
import { PageHero } from "@/components/sections/PageHero";
import { ContentBlocks, RelatedServices } from "@/components/sections/Content";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { Icon } from "@/components/ui/Icon";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema, webPageSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return buildMetadata({ title: industry.seo.title, description: industry.seo.description, path: `/industries/${industry.slug}`, absoluteTitle: true });
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();
  const path = `/industries/${industry.slug}`;
  const recommended = platforms.filter((p) => industry.platforms.includes(p.key));

  return (
    <>
      <PageHero
        eyebrow={`Industry: ${industry.shortName}`}
        title={industry.h1}
        answer={industry.answer}
        crumbs={[
          { name: "Industries", path: "/industries" },
          { name: industry.shortName, path },
        ]}
        aside={
          <div className="hidden justify-end lg:flex" aria-hidden="true">
            <div className="relative flex size-56 items-center justify-center rounded-full bg-night text-white">
              <div className="absolute top-2 right-2 size-14 rounded-full bg-clay" />
              <Icon name={industry.icon} className="size-20" />
            </div>
          </div>
        }
      />

      <section className="py-16 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-5 text-[1.1rem] leading-relaxed text-night">
            {industry.intro.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <aside className="rounded-[var(--radius-lg)] bg-cloud p-7 lg:self-start">
            <h2 className="text-xl font-extrabold text-night">Platforms we usually recommend</h2>
            <ul className="mt-5 space-y-3">
              {recommended.map((p) => (
                <li key={p.key} className="flex items-center gap-3 text-[0.97rem] text-night">
                  <span className="flex size-9 items-center justify-center rounded-full bg-night text-white">
                    <PlatformIcon platform={p.key} className="size-4" />
                  </span>
                  {p.name}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted">The final mix depends on your customers and goals, and is confirmed during strategy.</p>
          </aside>
        </div>
      </section>

      <section className="bg-cloud py-20 sm:py-24">
        <div className="container-site">
          <h2 className="max-w-3xl text-[2rem] leading-tight font-extrabold text-night sm:text-[2.5rem]">
            Common social media challenges for {industry.shortName.toLowerCase()}
          </h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industry.challenges.map((c) => (
              <li key={c.title} className="rounded-[var(--radius-md)] border border-cloud-deep bg-white p-6">
                <span className="block h-1 w-10 rounded-full bg-clay" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-bold text-night">{c.title}</h3>
                <p className="mt-2 text-[0.96rem] leading-relaxed text-muted">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <p className="eyebrow">
              <span className="inline-block size-2 rounded-full bg-clay" aria-hidden="true" />
              Our approach
            </p>
            <ContentBlocks blocks={industry.approach} />
          </div>
          <aside className="on-dark rounded-[var(--radius-lg)] bg-brand p-7 text-white lg:sticky lg:top-28 lg:self-start">
            <Lightbulb className="size-7 text-clay-soft" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-extrabold">Content ideas to get started</h2>
            <ol className="mt-5 space-y-3">
              {industry.contentIdeas.map((idea, i) => (
                <li key={idea} className="flex gap-3 text-[0.97rem] text-cloud/90">
                  <span className="font-display font-bold text-clay-soft">{i + 1}.</span>
                  {idea}
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      <section className="border-t border-line py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-[2rem] leading-tight font-extrabold text-night sm:text-[2.4rem]">{industry.shortName}: questions we hear</h2>
          <FaqAccordion faqs={industry.faqs} />
        </div>
      </section>

      <section className="bg-cloud py-20 sm:py-24">
        <div className="container-site">
          <RelatedServices slugs={industry.services} title={`Recommended services for ${industry.shortName.toLowerCase()}`} />
        </div>
      </section>

      <CtaBand title="Let’s plan social media that suits your industry." />
      <JsonLd
        data={[
          webPageSchema({ path, name: industry.seo.title, description: industry.seo.description }),
          serviceSchema({ name: industry.name, answer: industry.answer, slug: industry.slug }, path, "Social media management"),
        ]}
      />
    </>
  );
}
