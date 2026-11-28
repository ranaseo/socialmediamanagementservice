import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { caseStudies, hasRealCaseStudies } from "@/data/case-studies";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";

const title = "Portfolio & Case Studies";
const description = "Social media management case studies: client objectives, challenges, strategy, execution and verified results.";

// While only sample placeholders exist, keep this page out of search results.
export const metadata: Metadata = buildMetadata({ title, description, path: "/portfolio", index: hasRealCaseStudies });

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold tracking-wider text-brand uppercase">{title}</h3>
      <ul className="mt-3 space-y-2 text-[0.96rem] text-night">
        {items.map((i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-clay" aria-hidden="true" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Case studies and client work"
        intro={
          hasRealCaseStudies
            ? "Real client projects, published with permission, showing what we did and what changed."
            : "This is where we publish client case studies, with permission and verified results. The cards below are clearly labelled sample placeholders that show the structure each case study will follow."
        }
        crumbs={[{ name: "Portfolio", path: "/portfolio" }]}
      />
      <section className="py-20 sm:py-24">
        <div className="container-site space-y-8">
          {caseStudies.map((c, i) => (
            <article key={c.slug} className="overflow-hidden rounded-[var(--radius-lg)] border border-line bg-white lg:grid lg:grid-cols-[0.8fr_2fr]">
              <div className={`on-dark relative min-h-56 p-8 text-white ${["bg-brand", "bg-night", "bg-clay"][i % 3]}`}>
                <div className="wave-line absolute inset-x-0 bottom-8 h-4" aria-hidden="true" />
                {c.isSample && <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-night">Sample placeholder, not a real client</span>}
                <p className="mt-6 text-sm text-white/80">{c.industry}</p>
                <h2 className="mt-1 text-2xl font-extrabold">{c.client}</h2>
              </div>
              <div className="p-8">
                <p className="text-[1.02rem] text-muted">{c.overview}</p>
                <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  <Block title="Objectives" items={c.objectives} />
                  <Block title="Challenges" items={c.challenges} />
                  <Block title="Strategy" items={c.strategy} />
                  <Block title="Content execution" items={c.execution} />
                  <Block title="Campaign" items={[c.campaign]} />
                  <Block title="Measurable results" items={c.results} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Could your business be our next case study?" />
      <JsonLd data={webPageSchema({ path: "/portfolio", name: title, description, type: "CollectionPage" })} />
    </>
  );
}
