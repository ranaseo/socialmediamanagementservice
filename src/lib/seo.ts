import type { Metadata } from "next";
import { siteConfig, absoluteUrl } from "@/config/site";

type BuildMetadataInput = {
  title: string;
  description: string;
  path: string;
  /** Set false for utility, duplicate or sample-only pages. */
  index?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
  /** Use the title exactly as given instead of appending the brand. */
  absoluteTitle?: boolean;
  /** Share image. Leave out to use the site-wide image. */
  image?: { url: string; alt: string; width?: number; height?: number; type?: string };
};

const defaultImage = {
  url: siteConfig.ogImage,
  alt: `${siteConfig.name}: social media management for Australian businesses`,
  width: 1200,
  height: 630,
  type: "image/png",
};

/** Shared Metadata API helper so every page gets canonical, OG and Twitter tags. */
export function buildMetadata({
  title,
  description,
  path,
  index = true,
  type = "website",
  publishedTime,
  modifiedTime,
  keywords,
  absoluteTitle,
  image = defaultImage,
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: url },
    robots: index
      ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
      : { index: false, follow: true },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [image],
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
