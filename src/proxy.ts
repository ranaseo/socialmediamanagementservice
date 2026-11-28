import { NextResponse, type NextRequest } from "next/server";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { posts } from "@/data/posts";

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
  const { pathname } = request.nextUrl;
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
  matcher: ["/services/:slug", "/industries/:slug", "/blog/:slug", "/blog/category/:slug"],
};
