import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import { absoluteUrl } from "@/config/site";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = (await getContent()).servicesPage;
  return buildMetadata({ ...seo, path: "/services" });
}

const groups = [
  { heading: "Core management & marketing", slugs: ["social-media-management", "social-media-marketing", "social-media-account-management", "community-management"] },
  { heading: "Platform management", slugs: ["facebook-management", "instagram-management", "linkedin-management", "tiktok-management", "pinterest-management", "youtube-management"] },
  { heading: "Strategy, content, ads & insights", slugs: ["social-media-content-creation", "social-media-strategy", "social-media-advertising", "social-media-reporting-analytics"] },
];

export default async function ServicesPage() {
  const { servicesPage: page, services } = await getContent();
  const grouped = new Set(groups.flatMap((g) => g.slugs));
  const visibleGroups = [
    ...groups.map((g) => ({ heading: g.heading, items: g.slugs.map((slug) => services.find((s) => s.slug === slug)).filter((s) => s !== undefined) })),
    { heading: "More services", items: services.filter((s) => !grouped.has(s.slug)) },
  ].filter((g) => g.items.length > 0);
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        crumbs={[{ name: "Services", path: "/services" }]}
      />
      {visibleGroups.map((g, gi) => (
        <section key={g.heading} className={gi % 2 ? "bg-cloud py-16 sm:py-20" : "py-16 sm:py-20"}>
          <div className="container-site">
            <h2 className="text-[1.8rem] font-medium text-night sm:text-[2.2rem]">{g.heading}</h2>
            <div className="mt-10">
              <ServicesGrid items={g.items} />
            </div>
          </div>
        </section>
      ))}
      <CtaBand {...page.cta} />
      <JsonLd
        data={[
          webPageSchema({ path: "/services", name: page.seo.title, description: page.seo.description, type: "CollectionPage" }),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: absoluteUrl(`/services/${s.slug}`) })),
          },
        ]}
      />
    </>
  );
}
