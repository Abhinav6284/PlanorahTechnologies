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
- Styles: one file, `app/globals.css`, numbered sections; tokens at the top; later sections win. Section 40 is the base for the
  white body sections (white, one quiet grey, thin borders; orange is for the main button); 41 to 43 below it are the current look.
- Look (owner's request, 16 Dec 2026, sections 41 to 43 of `globals.css`): every page opens in a dark head with the fluted light
  (`components/home/FlutedLight.tsx`), whose colour follows the sun over Ludhiana (`lib/sun.ts`, preview with `?sun=HH`).
  h1/h2 use the condensed face. Pages change with a short fade (`components/PageTransition.tsx`; the owner turned down a ribbed-glass version). The home page adds the
  service wall, the brand film and the pinned disciplines stage. Scroll effects below the heads are section 43, driven by `--p` from
  `SiteScripts` (`data-scroll` kinds: enter, leave, through, read, pin); give list items `--i`/`--n` with `at()`/`of()` from `Blocks.tsx`. Moving start states sit under `html.motion`;
  without it everything shows its finished state. `DESIGN_SYSTEM.md` has the details; the older "platform style" notes there
  are history.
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
