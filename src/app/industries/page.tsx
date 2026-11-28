import type { Metadata } from "next";
import { industries } from "@/data/industries";
import { PageHero } from "@/components/sections/PageHero";
import { IndustryGrid } from "@/components/sections/HomeSections";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import { absoluteUrl } from "@/config/site";

const title = "Industries We Serve";
const description =
  "Social media management tailored to Australian industries, from small business, eCommerce and hospitality to real estate, healthcare, retail and trades.";

export const metadata: Metadata = buildMetadata({ title, description, path: "/industries" });

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries we serve"
        title="Social media management tailored to your industry"
        intro="Customers, platforms, regulations and content all differ by industry. Our industry pages explain how we adapt strategy and content for each sector we work with."
        crumbs={[{ name: "Industries", path: "/industries" }]}
      />
      <section className="py-16 sm:py-24">
        <div className="container-site">
          <IndustryGrid />
          <div className="mt-16 max-w-3xl rounded-[var(--radius-lg)] bg-cloud p-8">
            <h2 className="text-2xl font-extrabold text-night">Don’t see your industry?</h2>
            <p className="mt-3 text-muted">
              We work with many other Australian businesses, from not-for-profits to manufacturers. The fundamentals of good social media apply everywhere: know your audience, show real proof and stay consistent. Tell us about your business and we will tell you honestly whether we are a good fit.
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
      <JsonLd
        data={[
          webPageSchema({ path: "/industries", name: title, description, type: "CollectionPage" }),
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
