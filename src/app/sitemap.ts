import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { posts, blogCategories } from "@/data/posts";
import { hasRealCaseStudies } from "@/data/case-studies";

/** Update when site-wide content changes. */
const SITE_UPDATED = "2026-11-28";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/industries", priority: 0.8, changeFrequency: "monthly" },
    { path: "/pricing", priority: 0.9, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/process", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
    { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
    { path: "/resources", priority: 0.6, changeFrequency: "monthly" },
    { path: "/faqs", priority: 0.6, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms-and-conditions", priority: 0.2, changeFrequency: "yearly" },
  ];
  if (hasRealCaseStudies) staticRoutes.push({ path: "/portfolio", priority: 0.7, changeFrequency: "monthly" });

  const indexableCategories = blogCategories.filter((c) => posts.filter((p) => p.category === c.slug).length >= 3);

  return [
    ...staticRoutes.map((r) => ({ url: absoluteUrl(r.path), lastModified: SITE_UPDATED, changeFrequency: r.changeFrequency, priority: r.priority })),
    ...services.map((s) => ({ url: absoluteUrl(`/services/${s.slug}`), lastModified: SITE_UPDATED, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...industries.map((i) => ({ url: absoluteUrl(`/industries/${i.slug}`), lastModified: SITE_UPDATED, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: p.updated ?? p.published, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...indexableCategories.map((c) => ({ url: absoluteUrl(`/blog/category/${c.slug}`), lastModified: SITE_UPDATED, changeFrequency: "weekly" as const, priority: 0.4 })),
  ];
}
