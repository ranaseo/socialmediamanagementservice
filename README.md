# socialmediamanagementservice.com.au

Website for Social Media Management Service, an Australian social media management agency.

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript (strict) · Tailwind CSS 4 · Lucide icons. No other runtime dependencies.

## Where to edit things

| What | File |
|---|---|
| Business details (email, phone, WhatsApp, ABN, address, socials, team) | `src/config/site.ts` |
| Services (14 pages) | `src/data/services.ts` |
| Industries (10 pages) | `src/data/industries.ts` |
| Pricing tiers (set `priceMonthly` to show a price) | `src/data/pricing.ts` |
| Blog articles and categories | `src/data/posts.ts` |
| FAQs | `src/data/faqs.ts` |
| Testimonials (only `verified: true` are shown) | `src/data/testimonials.ts` |
| Case studies (samples are labelled and noindexed) | `src/data/case-studies.ts` |
| Navigation | `src/data/navigation.ts` |
| Brand colours, fonts, utilities | `src/app/globals.css`, `src/app/layout.tsx` |
| Redirects, security headers | `next.config.ts` |

Adding a service, industry or article = add an object to the data file. Pages, sitemap, navigation, llms.txt and the 404 guard update automatically.

## Structure
```
src/
  app/            routes, sitemap.ts, robots.ts, llms.txt, OG images, api/contact
  components/     layout, sections, forms, seo, analytics, ui
  config/site.ts  central business config
  data/           all page content
  lib/            seo.ts (metadata), schema.ts (JSON-LD), contact validation, utils
  proxy.ts        real 404s for unknown slugs
docs/             keyword map, SEO strategy & checklist, deployment
```

## Placeholders to replace
Everything that needs verified business information is `null` in `src/config/site.ts` and is hidden until filled. Portfolio items are clearly labelled samples. Prices show "Price on enquiry". Legal pages carry a template notice.

See `docs/deployment.md` to run and deploy.
