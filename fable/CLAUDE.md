@AGENTS.md

# Working on this site

- Next.js 16 App Router, **static export** (`output: 'export'`, trailing slashes). There are no API routes and no
  server components at request time; anything dynamic runs in the browser or in `server/inquiry-core.mjs`.
  Dynamic routes need `generateStaticParams` and `dynamicParams = false`; `params` is a Promise.
- Read env vars as literal `process.env.NEXT_PUBLIC_X` (see `lib/site.ts`); dynamic `process.env[key]` is not
  inlined into client bundles.
- Content lives in `lib/content/*.ts`. Service names must stay identical to `SERVICE_OPTIONS` in
  `server/inquiry-core.mjs` and `lib/inquiry.ts` (the forms validate against that list; a test compares them), and each needs an entry
  in `lib/content/quote.ts`. Prices only through `PRICING`.
- This is the live site, "the paper town" (port 3001, forms API on 3201). `../web` is the previous one, kept for reference. Read `DESIGN_SYSTEM.md` before changing the look.
- Styles: `app/globals.css` is layout and components carried over from `web/`; `app/fable.css` on top is this site's look and wins.
- The 3D town is `lib/town` and `components/town`. Scroll effects in the page sections use `--p` from `SiteScripts` as in `web/`.
- Analytics: call `track()` from `lib/analytics.ts` or put `data-event` / `data-label` on a link. Never send
  names, emails, phone numbers or free text; `sanitize()` drops them, but do not rely on it.
- The forms must only show success after a 2xx from the server. `lib/inquiry.ts` does the sending for both: `InquiryForm` and the
  "Get a quote" popup (`QuoteDialog`, opened by any link with `data-quote`). Email goes over SMTP (`SMTP_USER`, `SMTP_PASS`); never commit those.
- In dev the forms need `npm run dev:api` running beside `npm run dev`.

## Honesty rules (from the brief)

Do not invent clients, testimonials, reviews, ratings, results, contact details, addresses, prices, guarantees or
commercial terms, and do not add misleading structured data. Unverified material is labelled as such.

## Checks

`npm run typecheck`, `npm test`, `npm run build`. Visual: `npm run serve` and look at 360/390/768/1024/1440/1920.
There is no ESLint config in this project yet.
