import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getCategoryName, slugifyHeading } from "@/data/posts";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { RichText } from "@/components/ui/RichText";
import { RelatedServices } from "@/components/sections/Content";
import { PostCard } from "@/components/sections/PostCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { articleSchema } from "@/lib/schema";
import { formatDate } from "@/lib/utils";

/** Pages added in /admin after a deploy are sent as one complete document, not as a loading shell. */
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { posts } = await getContent();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getContent()).posts.find((p) => p.slug === slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.published,
    modifiedTime: post.updated || post.published,
    absoluteTitle: true,
    image: post.image
      ? { url: post.image, alt: post.imageAlt || post.title }
      : { url: `/blog/${post.slug}/opengraph-image`, alt: "Article from Social Media Management Service", width: 1200, height: 630, type: "image/png" },
  });
}

function TextBlock({ body, list }: { body: string[]; list?: string[] }) {
  return (
    <>
      {body.map((p) => (
        <p key={p.slice(0, 40)}>
          <RichText text={p} />
        </p>
      ))}
      {list && list.length > 0 && (
        <ul>
          {list.map((li) => (
            <li key={li}>
              <RichText text={li} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const { posts } = await getContent();
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const toc = post.sections.map((s) => ({ id: slugifyHeading(s.heading), text: s.heading }));
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const author = siteConfig.defaultAuthor;

  return (
    <>
      <article>
        <header className="relative overflow-hidden bg-cloud">
          <div className="container-site relative pt-8 pb-14">
            <Breadcrumbs
              items={[
                { name: "Blog", path: "/blog" },
                { name: post.title, path: `/blog/${post.slug}` },
              ]}
            />
            <div className="mt-10 max-w-4xl">
              <Link href={`/blog/category/${post.category}`} className="eyebrow hover:underline">
                {getCategoryName(post.category)}
              </Link>
              <h1 className="mt-4 text-[2.2rem] leading-[1.08] font-medium text-night sm:text-[3rem]">{post.title}</h1>
              <p className="mt-6 text-lg leading-relaxed text-muted">{post.description}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
                <span>
                  By <span className="font-semibold text-night">{author.name}</span>
                </span>
                <span>
                  Published <time dateTime={post.published}>{formatDate(post.published)}</time>
                </span>
                {post.updated && (
                  <span>
                    Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                  </span>
                )}
                <span>{post.readingMinutes} min read</span>
              </div>
            </div>
          </div>
        </header>

        <div className="container-site grid gap-14 py-14 lg:grid-cols-[1fr_280px] lg:py-20">
          <div className="max-w-3xl">
            {post.image && (
              <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl">
                <Image src={post.image} alt={post.imageAlt || ""} fill priority sizes="(min-width: 1024px) 768px, 100vw" className="object-cover" />
              </div>
            )}
            <div className="rounded-2xl border-l-4 border-clay bg-cloud p-6">
              <p className="text-sm font-semibold text-brand">Quick answer</p>
              <p className="mt-2 text-[1.08rem] leading-relaxed text-night">{post.answer}</p>
            </div>
            <div className="prose-site mt-4">
              {post.sections.map((s) => (
                <section key={s.heading} aria-labelledby={slugifyHeading(s.heading)}>
                  <h2 id={slugifyHeading(s.heading)}>{s.heading}</h2>
                  <TextBlock body={s.body} list={s.list} />
                  {s.subsections?.map((sub) => (
                    <div key={sub.heading}>
                      <h3>{sub.heading}</h3>
                      <TextBlock body={sub.body} list={sub.list} />
                    </div>
                  ))}
                  {s.image && (
                    <figure>
                      <Image src={s.image} alt={s.imageAlt || ""} width={1200} height={900} sizes="(min-width: 1024px) 768px, 100vw" className="h-auto w-full rounded-2xl" />
                      {s.imageCaption && <figcaption className="mt-3 text-sm text-muted">{s.imageCaption}</figcaption>}
                    </figure>
                  )}
                </section>
              ))}
            </div>

            {post.tags && post.tags.length > 0 && (
              <ul aria-label="Topics" className="mt-12 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <li key={t} className="rounded-full bg-cloud px-4 py-2 text-sm font-medium text-night">
                    {t}
                  </li>
                ))}
              </ul>
            )}

            {post.faqs.length > 0 && <section className="mt-16" aria-labelledby="faq-heading">
              <h2 id="faq-heading" className="mb-6 text-2xl font-medium text-night sm:text-3xl">
                Frequently asked questions
              </h2>
              <FaqAccordion faqs={post.faqs} schema={false} />
            </section>}

            <aside className="mt-16 rounded-[20px] bg-cloud p-7" aria-label="About the author">
              <p className="text-sm font-semibold text-brand">About the author</p>
              <p className="mt-2 font-display text-lg font-semibold text-night">{author.name}</p>
              <p className="mt-2 text-[0.96rem] leading-relaxed text-muted">{author.bio}</p>
            </aside>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav aria-label="Table of contents" className="rounded-2xl border border-line p-6">
              <p className="font-display font-semibold text-night">In this article</p>
              <ol className="mt-4 space-y-2.5 text-[0.92rem]">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="text-muted hover:text-brand">
                      {t.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        </div>
      </article>

      <section className="bg-cloud py-16 sm:py-20">
        <div className="container-site">
          <RelatedServices slugs={post.relatedServices} title="Services related to this article" />
        </div>
      </section>

      {more.length > 0 && (
        <section className="py-16 sm:py-20">
          <div className="container-site">
            <h2 className="text-2xl font-medium text-night sm:text-3xl">More articles</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand />
      <JsonLd data={articleSchema(post)} />
    </>
  );
}
