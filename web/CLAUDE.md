@AGENTS.md

# Working on this site

- Next.js 16 App Router, **static export** (`output: 'export'`, trailing slashes). There are no API routes and no
  server components at request time; anything dynamic runs in the browser or in `server/inquiry-core.mjs`.
  Dynamic routes need `generateStaticParams` and `dynamicParams = false`; `params` is a Promise.
- Read env vars as literal `process.env.NEXT_PUBLIC_X` (see `lib/site.ts`); dynamic `process.env[key]` is not
  inlined into client bundles.
- Content lives in `lib/content/*.ts`. Service names must stay identical to `SERVICE_OPTIONS` in
  `server/inquiry-core.mjs` (the form validates against that list). Prices only through `PRICING`.
- Styles: one file, `app/globals.css`, numbered sections; tokens at the top; section 40 is the current look and wins over earlier ones.
  Platform style (DigitalOcean, JetBrains, Meta for Developers): white, one quiet grey, thin borders, one font. Brand colours only in
  icons, picture backgrounds and the teal panel; orange is for the main button. See `DESIGN_SYSTEM.md`.
- Motion: small only (tabs, hover, the flow diagram); moving start states sit under `html.motion`. No scroll-driven or pinned sections.
- Analytics: call `track()` from `lib/analytics.ts` or put `data-event` / `data-label` on a link. Never send
  names, emails, phone numbers or free text; `sanitize()` drops them, but do not rely on it.
- The form must only show success after a 2xx from the server.

## Honesty rules (from the brief)

Do not invent clients, testimonials, reviews, ratings, results, contact details, addresses, prices, guarantees or
commercial terms, and do not add misleading structured data. Unverified material is labelled as such.

## Checks

`npm run typecheck`, `npm test`, `npm run build`. Visual: `npm run serve` and look at 360/390/768/1024/1440/1920.
There is no ESLint config in this project yet.
