import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import Image from "next/image";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";

export async function generateMetadata(): Promise<Metadata> {
  const { portfolioPage, caseStudies } = await getContent();
  // While only sample placeholders exist, keep this page out of search results.
  return buildMetadata({ ...portfolioPage.seo, path: "/portfolio", index: caseStudies.some((c) => !c.isSample) });
}

function Block({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3 className="text-sm font-semibold text-brand">{title}</h3>
      <ul className="mt-3 space-y-2 text-[0.96rem] text-night">
        {items.map((i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-night/30" aria-hidden="true" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function PortfolioPage() {
  const { portfolioPage: page, caseStudies } = await getContent();
  const hasRealCaseStudies = caseStudies.some((c) => !c.isSample);
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        intro={
          hasRealCaseStudies
            ? page.intro
            : "This is where we publish client case studies, with permission and verified results. The cards below are clearly labelled sample placeholders that show the structure each case study will follow."
        }
        crumbs={[{ name: "Portfolio", path: "/portfolio" }]}
      />
      <section className="py-20 sm:py-24">
        <div className="container-site space-y-8">
          {caseStudies.map((c) => (
            <article key={c.slug || c.client} className="overflow-hidden rounded-[20px] border border-line bg-white lg:grid lg:grid-cols-[0.8fr_2fr]">
              <div className="on-dark relative min-h-56 bg-night p-8 text-white">
                {c.image && (
                  <span className="relative mb-6 block aspect-[4/3] overflow-hidden rounded-xl">
                    <Image src={c.image} alt={c.imageAlt || c.client} fill sizes="(min-width: 1024px) 320px, 100vw" className="object-cover" />
                  </span>
                )}
                {c.isSample && <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-night">Sample placeholder, not a real client</span>}
                <p className="mt-6 text-sm text-white/80">{c.industry}</p>
                <h2 className="mt-1 text-2xl font-medium">{c.client}</h2>
              </div>
              <div className="p-8">
                <p className="text-[1.02rem] text-muted">{c.overview}</p>
                <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  <Block title="Objectives" items={c.objectives} />
                  <Block title="Challenges" items={c.challenges} />
                  <Block title="Strategy" items={c.strategy} />
                  <Block title="Content execution" items={c.execution} />
                  <Block title="Campaign" items={c.campaign ? [c.campaign] : []} />
                  <Block title="Measurable results" items={c.results} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Could your business be our next case study?" />
      <JsonLd data={webPageSchema({ path: "/portfolio", name: page.seo.title, description: page.seo.description, type: "CollectionPage" })} />
    </>
  );
}
