# Test report

Date: 13 December 2026. Environment: Windows 11, Node 22.19, Chrome (headless), Next.js 16.4.6.
Everything below was run on the final code against the production export (`npm run build`), served by
`server/serve.mjs` on localhost. Nothing here is estimated: where a check was not run, it says so.

## Platform style (16 December 2026, current)

Local production build, http://localhost:3200/.

- Typecheck and build: pass. Unit tests: 13 of 13. Browser tests (form, assessment, menu, analytics, reduced motion): 13 of 13.
- Links: 36 HTML files, 4,420 internal references, 0 broken.
- Lighthouse, home page, one run each: mobile performance 99, desktop 100; accessibility, best practices and SEO 100 on both.
  Mobile LCP 1.6 s, CLS 0, TBT 130 ms. Inner pages were not measured again on this version.
- No sideways scroll at 1440, 1100, 768 and 390 px.
- Not tested: real phones, the live server, and a real quote form delivery in production.

## White and orange redesign (15 December 2026)

| Check | Result |
|---|---|
| Typecheck, `npm test`, build | pass, 13 / 13, pass |
| Browser functions on home and contact (form errors, 201, 503, no personal data in analytics, assessment, mobile menu, reduced motion) | all pass |
| Links | 36 HTML files, 2,690 references, 0 broken |
| Sideways scrolling at 360, 390, 768, 1024, 1440, 1920 | none |
| Lighthouse desktop, home | 99 / 100 / 100 / 100 |
| Lighthouse mobile, home | performance 53 to 85 on a busy machine (largest paint 4.0 s at the end), accessibility, best practices and SEO 100 |
| Lighthouse mobile, six other pages | accessibility, best practices and SEO 100 |

The mobile performance score swings with the load on this machine and is the same with scroll motion on and off.
Measure it again on the deployed site.

## Cinematic dark redesign (14 December 2026)

Re-run after the redesign (all-dark surfaces, WebGL engine, Higgsfield imagery), same environment.

| Check | Result |
|---|---|
| `npx tsc --noEmit` | pass |
| `npm test` | 13 / 13 pass |
| `npm run build` | pass |
| Browser function tests (form 201 / 422 / 503, no PII in dataLayer, assessment, engine keyboard, mobile menu, reduced motion, 35 pages: one h1, canonical, JSON-LD, clean console) | all pass |
| Links | 36 HTML files, 2,716 internal references, 0 broken; 28 redirects resolve |
| Horizontal overflow at 360 / 390 / 768 / 1024 / 1440 / 1920 | none |
| WebGL scene, motion forced (`?motion=1`), 1440 and 1024 | hero gyroscope, scattered state, rings aligned to the five stage controls; canvas ground measured 17/255 against the page's 16 |
| Lighthouse, home, mobile preset | performance 91, accessibility 100, best practices 100, SEO 100 (LCP 3.5 s, TBT 80 ms, CLS 0) |
| Lighthouse, home, desktop preset (two runs) | performance 99 / 100, accessibility 100, best practices 100, SEO 100 (LCP 0.8–0.9 s, TBT 10–20 ms) |
| Lighthouse, services, mobile preset | 93 / 100 / 100 / 100 |

Fixed during this pass: the post-processing target stored the clear colour raw, which turned the 3D background
grey (43/255); rings crossing the problem text; the 3D start-up blocking the main thread for about 2 s on throttled
mobile (phones now get the rendered still, and desktop starts on first interaction or after 3 s with async shader
compilation); muted problem text at 4.44:1 contrast.

Note: Lighthouse does not interact with the page, so the 3D scene may start after its measurement window. On a
real visit the scene starts on the first mouse move or scroll; its cost then falls after first paint and input.

### After adding "Built and running" and the founder card (14 December)

| Check | Result |
|---|---|
| `npx tsc --noEmit`, `npm test`, `npm run build` | pass, 13 / 13, pass |
| Browser function tests (home, contact) | all pass |
| Links | 36 HTML files, 2,721 internal references, 0 broken |
| Horizontal overflow at 360–1920 | none |
| Screenshots 1440 and 390 of the new section and founder card | reviewed, no layout faults |
| Lighthouse, home, mobile preset | performance 74–85 across four runs (accessibility, best practices, SEO 100) |

The home performance score was lower than the morning run's 91, so the page was tested with and without the new
section side by side: 83–84 with it, 79–86 without. The section is not the cause; the machine was busier (other
Docker containers running). Re-measure on a quiet machine or on the deployed site.

## Build and static checks (13 December, previous design)

| Check | Command | Result |
|---|---|---|
| Production build (main + security + prefetch flatten) | `npm run build` | **Pass**: 37 main routes, 38 security routes, 67 prefetch files |
| Type checking | `npm run typecheck` | **Pass**, 0 errors |
| Unit tests | `npm test` | **13 / 13 pass** (10 inquiry handler, 3 assessment rules) |
| Lint | — | **Not run**: the project has no ESLint configuration or dependency. Adding `eslint-config-next` is an open item. |
| Design lint (taste skill `lint.mjs`) | — | Not run on the final code; the in-browser inspector (below) was used instead |

The unit tests cover: invalid JSON (400), oversized body (413), per-field validation (422), email accepted as
contact, honeypot (400), submissions under 2.5 s (400), production with no storage or webhook (**503, never a
false success**), disallowed origin (403), the sixth request in 10 minutes (429), webhook delivery with an
HMAC-SHA256 signature and without IP hash or user agent (201), and webhook failure (502). Every combination of
assessment answers maps to existing service pages.

## Functional tests in the browser

| Flow | Result |
|---|---|
| Contact form, empty submit | **Pass**: 4 inline errors, focus moves to the first field, `lead_form_error` sent |
| Contact form, valid submit | **Pass**: success shown only after the server's 201; record written to the dev store |
| Contact form, server answers 503 | **Pass**: error message with WhatsApp, phone and email fallbacks; no success state |
| Personal data in analytics | **Pass**: no name, email or phone in `dataLayer` after a submission |
| Assessment, four answers | **Pass**: recommendation, two service links and a pre-filled contact link; `assessment_started` and `assessment_completed` sent |
| Business Engine tabs, keyboard | **Pass**: ArrowRight moves selection and focus; one panel visible |
| Mobile menu | **Pass**: opens with focus inside; Escape closes and returns focus to the button |
| Reduced motion | **Pass**: no content left hidden |
| All 33 indexable pages | **Pass**: one `h1`, canonical, description, OG image, valid JSON-LD, no console errors |
| 404 | **Pass**: custom page, `noindex`, no canonical |
| Internal links | **Pass**: 2,712 references in 36 HTML files, 0 broken; all 28 redirect targets exist |
| Horizontal overflow at 360/390/768/1024/1440/1920 | **Pass** on 11 representative pages (the hero's parallax layer extends 2.5% past the edges by design and is clipped) |

## Lighthouse 12 (mobile, localhost, Brotli compression on)

Simulated throttling (Lighthouse default):

| Page | Perf | A11y | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 93 | 100 | 100 | 100 | 3.1 s | 0 | 90 ms |
| `/services/website-development/` | 91 | 100 | 100 | 100 | 3.5 s | 0 | 50 ms |
| `/contact/` | 95 | 97* | 100 | 100 | 2.8 s | 0 | 130 ms |
| `/insights/website-cost-ludhiana-punjab/` | 95 | 96* | 100 | 100 | 2.9 s | 0 | 70 ms |
| `/work/` | 96 | 96* | 100 | 100 | 2.7 s | 0 | 50 ms |
| `/about/` | 95 | 96* | 100 | 100 | 2.8 s | 0 | 110 ms |

\* measured before the last contrast fix (decorative numerals and the footer word); the two pages re-measured
after that fix score 100.

DevTools (applied) throttling, which measures real paints:

| Page | Perf | LCP | TBT |
|---|---|---|---|
| `/` | 78 | 1.9 s | 870 ms |
| `/services/website-development/` | 85 | 2.4 s | 430 ms |
| `/contact/`, `/work/`, `/about/`, article | 91–92 | 2.1–2.3 s | 210–300 ms |

CLS is 0 to 0.002 everywhere. INP was not measured (it needs real user interaction; check CrUX or GA4 Web Vitals
after launch).

### Against the targets

- Performance 90+: **met in simulated mode on all measured pages; not met under DevTools throttling on the home
  page (78) and service page (85).**
- SEO 95+, accessibility 95+: **met.**
- LCP ≤ 2.5 s: met under DevTools throttling (1.9–2.4 s); simulated mode estimates 2.7–3.5 s on localhost.
- CLS ≤ 0.1: met. INP ≤ 200 ms: not measured.

## Changes made during testing

- Hero paragraph no longer fades in (it is the LCP element); body font uses `display: optional`.
- Google's tag loads on first interaction or after 10 s (see CONVERSION_STRATEGY.md for the trade-off).
- Brotli/gzip added to `serve.mjs`; its compressed cache is keyed on file mtime and size.
- Webhook signature changed to HMAC-SHA256.
- `NEXT_PUBLIC_*` variables are read statically, so overrides reach client components.
- Fixed: consent card covering the hero CTA, capability rows breaking their grid, footer columns overflowing at
  390 px, form and process colours inside mixed surfaces, coral-on-coral button text in articles, "crm"/"ai"
  lower-casing, a link to the removed `/punjab/` page, missing size on the mobile hero source.

## Visual review

Screenshots were taken and reviewed at 360, 390, 768, 1024, 1440 and 1920 px across two refinement rounds
(home, services, a service page, contact, about, work, insights, industries, privacy). The design inspector's
remaining findings are deliberate: 01–05 numbering and the coral palette come from the brief, the concept
line wraps to three lines in the hero, and the consent card covers part of the page until the visitor chooses.

## Unresolved limitations

1. **Home page main-thread work** under DevTools throttling (TBT 870 ms): mostly React hydration of a long page.
   Next step: move more of the home page out of client components, or lazy-hydrate the assessment and engine.
2. **No ESLint** in the project.
3. **Case studies are unverified** (`verified: false`, disclosed on the page) until the owner confirms the figures.
4. **The closing video is 4.7 MB.** FFmpeg is not installed here, so it was not re-encoded; it is only loaded on
   desktop, lazily, and never on reduced motion or Save-Data. 19.5 Higgsfield credits were spent (see
   `HIGGSFIELD_ASSETS.md`).
5. **Privacy policy** needs a legal review before launch.
6. **Inquiry storage in production** depends on setting `DATABASE_URL` or `INQUIRY_WEBHOOK_URL`; the PostgreSQL
   path was not tested against a real database here (no database available). The webhook path and the dev store
   were tested.
7. **Real-device testing** (iOS Safari, Android Chrome, screen readers) was not done; tests used headless Chrome.
8. This machine has reduced motion switched on at the OS level, so the 3D renders still frames here unless the
   address has `?motion=1`. Screenshots of the motion were taken with that flag; the full
   motion layer was verified separately by emulation (18 animations on load, 65 elements animated while scrolling).
9. **The WebGL scene was tested in headless Chrome** (SwiftShader and the Intel GPU through ANGLE), not on Safari
   or a range of real GPUs.

## Brand film (added 2026-12-15)

Checked in headless Chrome at 1440 and 390 px: plays once when in view, ends on the logo, pauses when scrolled away,
replays, and with reduced motion waits for the play button. Byte ranges return 206 from `server/serve.mjs`. The first 60 fps
file sometimes froze part-way in headless Chrome although fully downloaded (cause not proven; a CPU overload test did not
reproduce it). The film is now 30 fps, which dropped 0-19 of 300 frames under full CPU load against 41-59 of 600, and
`IntroFilm` makes a tiny seek if playback stops advancing. That recovery has not been seen to fire. Not tested on a real
iPhone or Android phone.
