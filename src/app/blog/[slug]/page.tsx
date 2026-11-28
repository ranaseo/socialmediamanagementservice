import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, getPost, getCategoryName, slugifyHeading } from "@/data/posts";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { RelatedServices } from "@/components/sections/Content";
import { PostCard } from "@/components/sections/PostCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { articleSchema } from "@/lib/schema";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.published,
    modifiedTime: post.updated ?? post.published,
    absoluteTitle: true,
  });
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const toc = post.sections.map((s) => ({ id: slugifyHeading(s.heading), text: s.heading }));
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const author = siteConfig.defaultAuthor;

  return (
    <>
      <article>
        <header className="relative overflow-hidden bg-cloud">
          <div className="grain absolute inset-0 opacity-50" aria-hidden="true" />
          <div className="container-site relative pt-8 pb-14">
            <Breadcrumbs
              items={[
                { name: "Blog", path: "/blog" },
                { name: post.title, path: `/blog/${post.slug}` },
              ]}
            />
            <div className="mt-10 max-w-4xl">
              <Link href={`/blog/category/${post.category}`} className="eyebrow hover:underline">
                <span className="inline-block size-2 rounded-full bg-clay" aria-hidden="true" />
                {getCategoryName(post.category)}
              </Link>
              <h1 className="mt-4 text-[2.2rem] leading-[1.08] font-extrabold text-night sm:text-[3rem]">{post.title}</h1>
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
            <div className="rounded-[var(--radius-md)] border-l-4 border-clay bg-cloud p-6">
              <p className="text-sm font-semibold tracking-wider text-brand uppercase">Quick answer</p>
              <p className="mt-2 text-[1.08rem] leading-relaxed text-night">{post.answer}</p>
            </div>
            <div className="prose-site mt-4">
              {post.sections.map((s) => (
                <section key={s.heading} aria-labelledby={slugifyHeading(s.heading)}>
                  <h2 id={slugifyHeading(s.heading)}>{s.heading}</h2>
                  {s.body.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                  {s.list && (
                    <ul>
                      {s.list.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <section className="mt-16" aria-labelledby="faq-heading">
              <h2 id="faq-heading" className="mb-6 text-2xl font-extrabold text-night sm:text-3xl">
                Frequently asked questions
              </h2>
              <FaqAccordion faqs={post.faqs} schema={false} />
            </section>

            <aside className="mt-16 rounded-[var(--radius-lg)] bg-cloud p-7" aria-label="About the author">
              <p className="text-sm font-semibold tracking-wider text-brand uppercase">About the author</p>
              <p className="mt-2 font-display text-lg font-bold text-night">{author.name}</p>
              <p className="mt-2 text-[0.96rem] leading-relaxed text-muted">{author.bio}</p>
            </aside>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav aria-label="Table of contents" className="rounded-[var(--radius-md)] border border-line p-6">
              <p className="font-display font-bold text-night">In this article</p>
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
            <h2 className="text-2xl font-extrabold text-night sm:text-3xl">More articles</h2>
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
