import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { IndustryGrid } from "@/components/sections/HomeSections";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import { absoluteUrl } from "@/config/site";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = (await getContent()).industriesPage;
  return buildMetadata({ ...seo, path: "/industries" });
}

export default async function IndustriesPage() {
  const { industriesPage: page, industries } = await getContent();
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        crumbs={[{ name: "Industries", path: "/industries" }]}
      />
      <section className="py-16 sm:py-24">
        <div className="container-site">
          <IndustryGrid />
          <div className="mt-16 max-w-3xl rounded-[20px] bg-cloud p-8">
            <h2 className="text-2xl font-medium text-night">{page.otherTitle}</h2>
            <p className="mt-3 text-muted">
              {page.otherText}
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
      <JsonLd
        data={[
          webPageSchema({ path: "/industries", name: page.seo.title, description: page.seo.description, type: "CollectionPage" }),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: industries.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: absoluteUrl(`/industries/${s.slug}`) })),
          },
        ]}
      />
    </>
  );
}
