import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/types";
import { getCategoryName } from "@/data/posts";
import { formatDate } from "@/lib/utils";

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article className={`relative flex h-full flex-col rounded-2xl bg-white p-6 ring-1 ring-night/[0.08] transition-colors hover:ring-night/20 ${featured ? "lg:p-10" : ""}`}>
      {post.image && (
        <span className="relative mb-5 block aspect-[16/9] overflow-hidden rounded-xl">
          <Image src={post.image} alt={post.imageAlt || ""} fill sizes={featured ? "(min-width: 1024px) 1100px, 100vw" : "(min-width: 1024px) 400px, 100vw"} className="object-cover" />
        </span>
      )}
      <p className="text-sm text-muted">
        {getCategoryName(post.category)} · {post.readingMinutes} min read
      </p>
      <h3 className={`mt-3 font-medium text-night ${featured ? "text-2xl lg:text-3xl" : "text-xl"}`}>
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
          {post.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-muted">{post.description}</p>
      <p className="mt-6 text-sm text-muted">
        <time dateTime={post.published}>{formatDate(post.published)}</time>
      </p>
    </article>
  );
}
