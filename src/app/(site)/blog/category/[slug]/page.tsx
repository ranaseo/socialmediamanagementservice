import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogCategories } from "@/data/posts";
import { PageHero } from "@/components/sections/PageHero";
import { PostCard } from "@/components/sections/PostCard";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

/** Pages added in /admin after a deploy are sent as one complete document, not as a loading shell. */
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

/** Minimum number of posts before a category page is indexable (avoids thin pages). */
const MIN_POSTS_TO_INDEX = 3;

export async function generateStaticParams() {
  const { posts } = await getContent();
  return blogCategories.filter((c) => posts.some((p) => p.category === c.slug)).map((c) => ({ slug: c.slug }));
}

async function getCategory(slug: string) {
  const { posts } = await getContent();
  const category = blogCategories.find((c) => c.slug === slug);
  if (!category) return null;
  const items = posts.filter((p) => p.category === slug);
  return items.length ? { category, items } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await getCategory(slug);
  if (!data) return {};
  return buildMetadata({
    title: `${data.category.name} Articles`,
    description: `Articles about ${data.category.name.toLowerCase()} for Australian businesses.`,
    path: `/blog/category/${slug}`,
    index: data.items.length >= MIN_POSTS_TO_INDEX,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const data = await getCategory(slug);
  if (!data) notFound();
  return (
    <>
      <PageHero
        eyebrow="Blog category"
        title={data.category.name}
        crumbs={[
          { name: "Blog", path: "/blog" },
          { name: data.category.name, path: `/blog/category/${slug}` },
        ]}
        cta={false}
      />
      <section className="py-16 sm:py-20">
        <ul className="container-site grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
