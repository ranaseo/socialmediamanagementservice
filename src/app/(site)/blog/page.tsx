import type { Metadata } from "next";
import Link from "next/link";
import { blogCategories } from "@/data/posts";
import { PageHero } from "@/components/sections/PageHero";
import { PostCard } from "@/components/sections/PostCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import { absoluteUrl } from "@/config/site";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = (await getContent()).blogPage;
  return buildMetadata({ ...seo, path: "/blog" });
}

export default async function BlogPage() {
  const { blogPage: page, posts } = await getContent();
  const [first, ...rest] = [...posts].sort((a, b) => b.published.localeCompare(a.published));
  const activeCategories = blogCategories.filter((c) => posts.some((p) => p.category === c.slug));
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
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
          webPageSchema({ path: "/blog", name: page.seo.title, description: page.seo.description, type: "CollectionPage" }),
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
