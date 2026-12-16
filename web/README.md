# Planorah Technologies website

The production website for Planorah Technologies: a static Next.js (App Router, TypeScript) site with one small
server function for the inquiry form. Concept: a white and orange service site.

## Run it

```bash
npm ci
npm run dev          # http://localhost:3000 while editing
npm run build        # full production export to out/ (also builds ../security into out/security/)
npm run build:main   # main site only, faster
npm run serve        # serves out/ AND handles POST /api/inquiry on http://localhost:3200
npm test             # inquiry handler + assessment rules (node:test)
npm run typecheck
npm run assets:hero  # re-optimise the hero render into AVIF/WebP sizes + the OG image
```

To test the forms locally: run `npm run dev` and, in a second terminal, `npm run dev:api` (port 3200), then use any "Get a quote" button or
`/contact/`. To receive real emails, put the Gmail app password in `.env.local` (see `.env.example`) and restart `dev:api`. With no
email, database or webhook configured and `NODE_ENV` not `production`, submissions go to `web/.data/inquiries.ndjson`.

## Map

| Area | Where |
|---|---|
| Contact details, prices, navigation, feature flags | `lib/site.ts` (env overrides in `.env.example`) |
| Services, capabilities, industries, work, insights, home copy | `lib/content/*.ts` |
| Assessment questions and the rules that turn answers into a recommendation | `lib/content/assessment.ts` |
| Page layouts | `app/**/page.tsx` (dynamic: `services/[slug]`, `industries/[slug]`, `work/[slug]`) |
| Articles | `app/insights/<slug>/page.tsx` + their metadata in `lib/content/insights.ts` |
| Design system (tokens, every component style) | `app/globals.css`, documented in `DESIGN_SYSTEM.md` |
| SEO: metadata, JSON-LD, sitemap, robots | `lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts` → `SEO_STRATEGY.md` |
| Analytics, attribution, experiments | `lib/analytics.ts`, `lib/attribution.ts`, `lib/experiments.ts`, `components/Consent.tsx` → `CONVERSION_STRATEGY.md` |
| Inquiry backend | `server/inquiry-core.mjs` (shared), `../api/inquiry.mjs` (Vercel), `server/serve.mjs` (self-host), `server/schema.sql` |
| Look, components, scroll motion | `app/globals.css`, `components/SiteScripts.tsx` → `DESIGN_SYSTEM.md` |
| Redirects from the previous site | `../vercel.json` |

## Prices

Configured once in `PRICING` (`lib/site.ts`) and read everywhere (service pages, capability list, Service
structured data): websites from ₹15,000; CRM, custom software and apps from ₹50,000; Google Business Profile from
₹10,000. No other prices, guarantees or commercial terms appear on the site.

## Before launch (owner)

1. **Case studies** in `lib/content/work.ts` were carried over from the previous site and are marked
   `verified: false`; the site shows them with a disclosure. Confirm each figure, or set `SHOW_UNVERIFIED_WORK`
   to `false` to hide them.
2. **Privacy policy** (`app/privacy-policy/page.tsx`) was rewritten for server-side storage. Have it reviewed.
3. **Inquiry delivery**: set `SMTP_USER` and `SMTP_PASS` (email), `DATABASE_URL` and/or `INQUIRY_WEBHOOK_URL` in the host. Without any, production
   refuses submissions with 503 and shows the WhatsApp, phone and email fallbacks.
4. **LocalBusiness data** is off (`NEXT_PUBLIC_LOCATION_VERIFIED=false`) until the address and hours match a
   verified Google Business Profile.
5. **Pictures** are screenshots of our own products with sample data (`lib/content/products.ts`).

See `DEPLOYMENT.md` for hosting and `TEST_REPORT.md` for what was tested and what is still open.
