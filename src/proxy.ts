import { NextResponse, type NextRequest } from "next/server";
import { buildContent } from "@/lib/cms/build-content";
import { readContentDoc } from "@/lib/cms/store";
import { siteConfig } from "@/config/site";

/**
 * Returns a real 404 status for unknown slugs on dynamic routes.
 * With Cache Components the page shell streams with a 200 before notFound()
 * runs, so the slug is validated here, before rendering starts.
 */
type Slugs = Record<string, Set<string>>;
const REFRESH_MS = 60_000;
const RETRY_UNKNOWN_MS = 3_000;
let cached: { at: number; slugs: Slugs } | null = null;

async function loadSlugs(): Promise<Slugs> {
  const { services, industries, posts } = buildContent((await readContentDoc()).doc);
  const slugs = {
    services: new Set(services.map((s) => s.slug)),
    industries: new Set(industries.map((i) => i.slug)),
    blog: new Set(posts.map((p) => p.slug)),
    "blog/category": new Set(posts.map((p) => p.category)),
  };
  cached = { at: Date.now(), slugs };
  return slugs;
}

/** Pages can be added or removed in /admin, so an unknown address is checked again before a 404. */
async function isKnown(section: string, slug: string) {
  try {
    const age = cached ? Date.now() - cached.at : Infinity;
    if (cached && age < REFRESH_MS) {
      if (cached.slugs[section].has(slug)) return true;
      if (age < RETRY_UNKNOWN_MS) return false;
    }
    return (await loadSlugs())[section].has(slug);
  } catch {
    // Storage is unreachable: use the last known list, or let the page decide.
    return cached?.slugs[section].has(slug) ?? true;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Keep *.vercel.app out of search engines.
  // Production on vercel.app: permanent redirect to the real domain.
  // Preview deployments: serve normally but mark noindex.
  const host = (request.headers.get("host") ?? "").toLowerCase();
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
    if (!(await isKnown(section, slug))) {
      return NextResponse.rewrite(new URL("/__not-found", request.url));
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
