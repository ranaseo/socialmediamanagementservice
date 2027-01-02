import { ImageResponse } from "next/og";
import { getContent } from "@/lib/content";
import { OgCard } from "@/components/seo/OgCard";

export const alt = "Article from Social Media Management Service";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  const { posts } = await getContent();
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = (await getContent()).posts.find((p) => p.slug === slug);
  return new ImageResponse(<OgCard title={post?.title ?? "Social media insights"} kicker="Guide for Australian businesses" />, size);
}
