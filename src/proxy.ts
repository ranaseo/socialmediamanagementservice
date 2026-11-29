import { NextResponse, type NextRequest } from "next/server";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { posts } from "@/data/posts";
import { siteConfig } from "@/config/site";

/**
 * Returns a real 404 status for unknown slugs on dynamic routes.
 * With Cache Components the page shell streams with a 200 before notFound()
 * runs, so the slug is validated here, before rendering starts.
 */
const known: Record<string, Set<string>> = {
  services: new Set(services.map((s) => s.slug)),
  industries: new Set(industries.map((i) => i.slug)),
  blog: new Set(posts.map((p) => p.slug)),
  "blog/category": new Set(posts.map((p) => p.category)),
};

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Keep *.vercel.app out of search engines.
  // Production on vercel.app: permanent redirect to the real domain.
  // Preview deployments: serve normally but mark noindex.
  const host = (request.headers.get("host") ?? "").toLowerCase();
  // One canonical host: www redirects to the bare domain.
  if (host === `www.${siteConfig.domain}`) {
    return NextResponse.redirect(`${siteConfig.url}${pathname}${search}`, 308);
  }
  if (host.endsWith(".vercel.app")) {
    if (process.env.VERCEL_ENV === "production") {
      return NextResponse.redirect(`${siteConfig.url}${pathname}${search}`, 308);
    }
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }

  const match = pathname.match(/^\/(services|industries|blog\/category|blog)\/([^/]+)\/?$/);
  if (match) {
    const [, section, slug] = match;
    if (section === "blog" && slug === "category") return NextResponse.next();
    if (!known[section]?.has(slug)) {
      return NextResponse.rewrite(new URL("/__not-found", request.url));
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
