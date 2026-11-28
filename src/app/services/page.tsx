import type { Metadata } from "next";
import { services } from "@/data/services";
import { PageHero } from "@/components/sections/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import { absoluteUrl } from "@/config/site";

const title = "Social Media Services for Australian Businesses";
const description =
  "Explore our social media services: management, marketing, platform management, content creation, strategy, advertising, community management and reporting.";

export const metadata: Metadata = buildMetadata({ title, description, path: "/services" });

const groups = [
  { heading: "Core management & marketing", slugs: ["social-media-management", "social-media-marketing", "social-media-account-management", "community-management"] },
  { heading: "Platform management", slugs: ["facebook-management", "instagram-management", "linkedin-management", "tiktok-management", "pinterest-management", "youtube-management"] },
  { heading: "Strategy, content, ads & insights", slugs: ["social-media-content-creation", "social-media-strategy", "social-media-advertising", "social-media-reporting-analytics"] },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Social media services built around your business goals"
        intro="Choose complete social media management, a single platform, or specialist support such as content creation, advertising or reporting. Every service is delivered remotely for businesses across Australia."
        crumbs={[{ name: "Services", path: "/services" }]}
      />
      {groups.map((g, gi) => (
        <section key={g.heading} className={gi % 2 ? "bg-cloud py-16 sm:py-20" : "py-16 sm:py-20"}>
          <div className="container-site">
            <h2 className="text-[1.8rem] font-extrabold text-night sm:text-[2.2rem]">{g.heading}</h2>
            <div className="mt-10">
              <ServicesGrid items={g.slugs.map((s) => services.find((x) => x.slug === s)!).filter(Boolean)} />
            </div>
          </div>
        </section>
      ))}
      <CtaBand title="Not sure which service you need?" text="Tell us what you want social media to achieve. We will recommend the simplest scope that gets you there." />
      <JsonLd
        data={[
          webPageSchema({ path: "/services", name: title, description, type: "CollectionPage" }),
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
