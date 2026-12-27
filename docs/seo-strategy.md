# SEO, AIO and GEO strategy

## Internal linking strategy

The site uses a hub-and-spoke model so every page is at most two clicks from the homepage.

| From | Links to | Anchor style |
|---|---|---|
| Header mega-menus (every page) | All 14 services, all 10 industries, pricing, process, about, blog | Short service/industry names |
| Footer (every page) | Company pages, 8 services, 8 industries, resources, legal | Descriptive names |
| Homepage | 8 featured services, 6 platform services, 10 industries, process, portfolio, pricing, FAQs | "Learn more about {service}", platform names |
| Service page | 4 related services (data: `related`), 3 industries (`industries`), contact, pricing | Full service names |
| Industry page | 4 recommended services (`services`), contact | Full service names |
| Blog post | 3 related services (`relatedServices`), category, 3 more articles, contact | Full service names and article titles |
| Breadcrumbs | Parent hubs | Hub names |

Topical clusters: **management** (management, account management, community management, reporting) ↔ **marketing** (marketing, advertising, strategy) ↔ **content** (content creation, Instagram, TikTok, YouTube, Pinterest) ↔ **B2B** (LinkedIn, professional services). Edit the `related` arrays in `src/data/services.ts` to change links; no template changes needed.

When you publish a new article, add 2 to 3 contextual links to it from older related posts and add its slug to the relevant service's FAQs or sections if it answers a question there.

## Technical SEO checklist

Implemented in code:

- [x] XML sitemap generated from real routes (`src/app/sitemap.ts`), excludes noindex pages
- [x] robots.txt allows all crawlers (including AI search crawlers), blocks `/api/`, blocks everything on non-production deployments
- [x] Canonical URL on every page, always on `https://www.socialmediamanagementservice.com.au`
- [x] Real 404 status for unknown slugs (`src/proxy.ts`) and custom 404 page (noindex)
- [x] 308 redirects for common legacy URLs (`next.config.ts` → `redirects()`)
- [x] Unique title and meta description on every page (checked by crawl, no duplicates, titles under 580 px, descriptions under 920 px)
- [x] Exactly one H1 per page, logical H2/H3 hierarchy
- [x] Breadcrumbs (visible + BreadcrumbList JSON-LD) on all inner pages
- [x] Open Graph + Twitter card metadata; generated OG images for site and every blog post
- [x] JSON-LD: Organization + ProfessionalService, WebSite, WebPage/AboutPage/ContactPage/CollectionPage, Service, BreadcrumbList, Article, ItemList, FAQPage (only where the FAQs are visible), Person (when team members are added)
- [x] No fabricated reviews, ratings, address, ABN or credentials in schema; empty config values are omitted
- [x] noindex controls: portfolio (while only samples exist), blog categories with fewer than 3 posts, 404
- [x] All content server-rendered and statically prerendered (crawlable without JavaScript)
- [x] `lang="en-AU"`, Australian English throughout
- [x] llms.txt at `/llms.txt` (optional machine-readable guide)
- [x] Security headers; `X-Powered-By` removed

Before and after launch (manual):

- [ ] Fill in `src/config/site.ts` with verified email, phone, socials, ABN, team
- [ ] Verify the domain in Google Search Console and Bing Webmaster Tools; submit `/sitemap.xml`
- [ ] Test 3 to 5 templates in Rich Results Test and validator.schema.org
- [ ] Run PageSpeed Insights (mobile) on home, a service page and a blog post
- [ ] Set up Google Business Profile (service-area business, no public address unless verified) and use identical name/description/URL
- [ ] Create the social profiles and add them to `siteConfig.social` (feeds `sameAs`)
- [ ] Replace portfolio samples with real case studies; the page becomes indexable automatically
- [ ] Add genuine testimonials (with written permission) to `src/data/testimonials.ts`
- [ ] Have a lawyer review the Privacy Policy and Terms

Note on FAQPage: Google currently shows FAQ rich results only for authoritative government and health sites, so expect no FAQ rich result. The markup is still valid and matches visible content.

## AIO / GEO (AI search) approach

- **Entity clarity**: one consistent description of the business (`siteConfig.description`) used in meta, schema, footer and llms.txt.
- **Answer-first content**: every service, industry and article opens with a direct 1 to 3 sentence answer (`answer` field, shown as a highlighted block) followed by detail.
- **Conversational queries** answered on-page: "What is social media management?", "Who provides social media management services in Australia?", "How much does social media management cost?", "What does a social media manager do?", "Is it worth it for small businesses?", "Which platforms should my business use?" (FAQs, pricing, strategy service, blog).
- **Crawler access**: robots.txt does not block GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot or Google-Extended. To opt out of AI training only, add per-agent rules in `src/app/robots.ts`.
- No promise of AI citations or rankings. Measure with Search Console and referral traffic from AI tools.

## Local SEO (Australia)

- National target: Australia. The business is positioned as a remote, Australia-wide service; no physical office is claimed.
- City themes are covered naturally on /about ("Where we work") and the FAQs, not with mass-produced city pages.
- Only create a city page (e.g. `/locations/brisbane`) when there is genuine local value: local clients and case studies, local team, events or a verified office. Build it as a new data-driven route like industries.

## Blog plan

Published (7): complete guide, cost, how to choose an agency, content calendar, posting frequency, how to switch agencies, what NDIS providers can post.

Planned (in `plannedPosts`, not published): benefits of hiring a social media manager; strategies for Australian small businesses; Facebook vs Instagram; organic vs paid; trends for Australian businesses. Publish roughly 2 per month, each with original insight, FAQs and links to a service.
