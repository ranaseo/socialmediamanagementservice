import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Public content is open to search engines and AI crawlers (Googlebot, Bingbot,
 * OAI-SearchBot, GPTBot, PerplexityBot, ClaudeBot, Google-Extended, etc.).
 * Only API routes and the admin area are disallowed. To opt out of AI training crawlers, add
 * specific rules for those user agents here.
 *
 * Non-production deployments (e.g. Vercel previews) are blocked entirely.
 */
export default function robots(): MetadataRoute.Robots {
  const isProduction = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : process.env.NODE_ENV === "production";
  if (!isProduction) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/admin"] }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
