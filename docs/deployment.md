# Deployment

## Requirements
- Node.js 20.9+ (built and tested on Node 22)
- npm

## Local development
```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
```

## Quality checks
```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Deploy to Vercel (recommended)
1. Push this folder to a GitHub repository.
2. In Vercel: New Project → import the repo. Framework preset: Next.js. No build settings to change.
3. Add environment variables from `.env.example` (Production scope).
4. Add the domain `socialmediamanagementservice.com.au` and `www` (www is the primary domain; the apex redirects to www in Vercel).
5. Deploy. Preview deployments are automatically blocked from indexing by `robots.ts`.

## Other hosts (Node server)
```bash
npm ci && npm run build && npm start   # PORT=3000 by default
```
Run behind a reverse proxy with HTTPS. Set `NODE_ENV=production`. The site uses Next.js Cache Components and Proxy, so it needs the Node.js runtime (not a static export).

## Admin area (/admin)
1. In Vercel, open the project, then Storage. Create a **private** Blob store and connect it to the project (Production and Preview). Vercel adds the storage variables.
2. In Settings, Environment Variables, add `ADMIN_PASSWORD` (12 characters or more, marked Sensitive).
3. Redeploy, then sign in at `/admin`.

Changing `ADMIN_PASSWORD` and redeploying signs everyone out. The last 20 versions of each section are kept. Edits made on a preview link never change the live website. If storage cannot be reached, visitors keep seeing the last cached pages.

## Contact form email
Uses Resend's HTTP API (no SDK). Create a Resend account, verify your domain, then set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`. Until these are set, the form validates input but shows an error instead of a fake success message. To use another provider, replace `deliver()` in `src/app/api/contact/route.ts`.

Spam protection: honeypot field, minimum fill time and per-IP rate limiting (in-memory; use Upstash/Redis or Cloudflare Turnstile for multi-instance hosting).

## Analytics
Set any of `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_META_PIXEL_ID`. A consent banner appears only when at least one ID is set; trackers load only after opt-in.

Tracked events (via `data-track` attributes and the form): `consultation_click`, `pricing_enquiry`, `contact_form_submit`, `phone_click`, `email_click`, `whatsapp_click`. Mark `contact_form_submit` as a key event in GA4.

## After launch
See the checklist in `docs/seo-strategy.md`.
