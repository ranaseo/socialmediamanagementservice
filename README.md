# socialmediamanagementservice.com.au

Website for Social Media Management Service, an Australian social media management agency.

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript (strict) · Tailwind CSS 4 · Lucide icons. Vercel Blob for edited content.

## Editing content
Sign in at `/admin` to edit text, prices, blog posts, services, reviews, images and business details. Saved changes appear on the website straight away, without a deploy.

How it works:

- `src/data/*` and `src/config/site.ts` hold the built-in text. A section edited in `/admin` replaces its built-in text, so later changes to those files no longer show for that section.
- `src/lib/cms/schema.ts` lists every editable field. The forms and the validation are generated from it.
- `src/lib/cms/store.ts` saves edits and images: a private Vercel Blob store when deployed, the `.cms` folder locally. Production and preview are kept apart.
- Pages read content with `getContent()` from `src/lib/content.ts`.

To add an editable field: add a default in `src/data`, add the field in `schema.ts`, then use it in the page.

Changed in code only: navigation (`src/data/navigation.ts`), colours and fonts (`src/app/globals.css`), redirects and security headers (`next.config.ts`).

## Structure
```
src/
  app/(site)/     public pages
  app/admin/      content editor
  app/            sitemap.ts, robots.ts, llms.txt, OG images, api/contact
  components/     layout, sections, forms, seo, analytics, ui
  config/site.ts  central business config
  data/           all page content
  lib/cms/        editor fields, storage, sign-in
  lib/            seo.ts (metadata), schema.ts (JSON-LD), contact validation, utils
  proxy.ts        real 404s for unknown slugs
docs/             keyword map, SEO strategy & checklist, deployment
```

## Placeholders to replace
Business details that are empty in `/admin` are hidden on the website. Portfolio items are clearly labelled samples. Prices show "Price on enquiry". Legal pages carry a template notice.

See `docs/deployment.md` to run and deploy.
