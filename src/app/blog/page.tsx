import type { Metadata } from "next";
import Link from "next/link";
import { posts, blogCategories } from "@/data/posts";
import { PageHero } from "@/components/sections/PageHero";
import { PostCard } from "@/components/sections/PostCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import { absoluteUrl } from "@/config/site";

const title = "Social Media Marketing Blog for Australian Businesses";
const description =
  "Practical guides on social media management, marketing, content creation and strategy, written for Australian business owners and marketers.";

export const metadata: Metadata = buildMetadata({ title, description, path: "/blog" });

export default function BlogPage() {
  const [first, ...rest] = [...posts].sort((a, b) => b.published.localeCompare(a.published));
  const activeCategories = blogCategories.filter((c) => posts.some((p) => p.category === c.slug));
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Social media insights for Australian businesses"
        intro="Practical, honest guides on managing and marketing your business on social media. No hype, no hacks, just what works."
        crumbs={[{ name: "Blog", path: "/blog" }]}
        cta={false}
      />
      <section className="py-16 sm:py-20">
        <div className="container-site">
          <nav aria-label="Blog categories">
            <ul className="flex flex-wrap gap-2">
              {activeCategories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/blog/category/${c.slug}`} className="inline-flex min-h-10 items-center rounded-full bg-cloud px-4 text-sm font-medium text-night hover:bg-cloud-deep">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-10">{first && <PostCard post={first} featured />}</div>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <li key={p.slug}>
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
      <JsonLd
        data={[
          webPageSchema({ path: "/blog", name: title, description, type: "CollectionPage" }),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/blog/${p.slug}`), name: p.title })),
          },
        ]}
      />
    </>
  );
}
