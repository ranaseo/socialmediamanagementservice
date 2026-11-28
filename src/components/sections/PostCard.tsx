import Link from "next/link";
import type { Post } from "@/types";
import { getCategoryName } from "@/data/posts";
import { formatDate } from "@/lib/utils";

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article className={`group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-line bg-white transition-all hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(20,24,43,0.4)] ${featured ? "lg:flex-row" : ""}`}>
      <div className={`relative bg-brand ${featured ? "aspect-[16/9] lg:aspect-auto lg:w-1/2" : "aspect-[16/9]"}`} aria-hidden="true">
        <div className="wave-line absolute inset-x-0 bottom-8 h-4" />
        <div className="absolute top-5 right-5 size-12 rounded-full bg-clay" />
        <p className="absolute bottom-16 left-6 right-6 font-display text-xl leading-tight font-extrabold text-white/95">{post.primaryKeyword}</p>
      </div>
      <div className={`flex flex-1 flex-col p-6 ${featured ? "lg:p-10" : ""}`}>
        <p className="text-xs font-semibold tracking-wider text-brand uppercase">{getCategoryName(post.category)}</p>
        <h3 className={`mt-3 font-bold text-night ${featured ? "text-2xl lg:text-3xl" : "text-lg"}`}>
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{post.description}</p>
        <p className="mt-5 text-sm text-muted">
          <time dateTime={post.published}>{formatDate(post.published)}</time> · {post.readingMinutes} min read
        </p>
      </div>
    </article>
  );
}
