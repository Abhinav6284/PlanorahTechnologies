# Design system: white and orange

A plain service-company site: what we do, what it costs, proof, how it works, ask for a quote. Orange is used as whole
fields behind real screens of our own software. The earlier dark 3D version is kept in
`d:/Planorah Technologies/_backup/web-dark-3d-2026-12-15`.

## Colour (tokens in `app/globals.css`)

| Token | Value | Use |
|---|---|---|
| `--paper`, `--paper-2`, `--paper-3` | #ffffff, #f7f5f3, #efebe7 | page, quiet section, chips and hover |
| `--tint` | #fff0e6 | offer cards, founder card, footer |
| `--orange` | #ff6a13 | picture fields, buttons, orange sections. Text on it is `--ink`, never white (contrast) |
| `--orange-ink` | #b94000 | small orange text and icons on light surfaces |
| `--ink`, `--ink-2` | #1a1613, #57504a | text, secondary text |

Surfaces: `tone-white`, `tone-grey`, `tone-tint`, `tone-orange`. Radius: 8px controls, 16px panels.

## Type

Archivo (display) and Instrument Sans (text), self-hosted. `app/fonts/rupee-*.woff2` hold only the ₹ sign so the 95 KB
extended font files are not fetched for it.

## Components

| Component | File |
|---|---|
| Hero, offers with prices, products, process, industries, founder, FAQ, quote form | `app/page.tsx` |
| Page head with optional picture (`plate`: software, website, phones), service rows, closing band | `components/Blocks.tsx` |
| Screenshots and photographs | `components/Pic.tsx` |

Pictures are our own products and always captioned as ours. Never place them where they could read as client work.

## Scroll motion

- `SiteScripts` writes `--p` (0 to 1) on each `[data-scroll]` element; section 32 of the stylesheet does the rest with CSS
  transforms and `clip-path`. `hero` and `pin` are tall sections with a sticky child (1000px and wider, 600px and taller);
  `enter` runs as an element rises into view. The scroll itself is never captured.
- Hero: the orange field opens to full width while the dashboard turns to face the visitor. Products tilt into place.
  The six process steps travel sideways.
- All motion needs `html.motion`, set before first paint unless the device asks for reduced motion. The footer switch or
  `?motion=1` / `?motion=0` overrides it and is remembered. Without it every page is complete and static.

## Brand film

`components/IntroFilm.tsx` plays `public/assets/video/intro.mp4` (10 s, silent, 1920×1080, 30 fps, 0.7 MB) once when it is in view, with a
pause and replay button. Source: `d:/Planorah Technologies/planorah-intro-site`, a recoloured copy of the owner's
`C:/Users/abhin/planorah-intro`. Re-render there with `npx remotion render PlanorahIntro out/intro-site-30.mp4 --every-nth-frame=2 --crf=22 --muted --color-space=bt709
--image-format=png` (without bt709 the orange shifts in browsers).

## Palette update, 2026-12-16 (replaces the white and orange colours described above)

One field colour per block, white in between.

| Token | Value | Use |
| --- | --- | --- |
| `--teal` | #0b4f4c | main colour: hero panel, assessment, closing band, footer. White text |
| `--marigold` / `--marigold-tint` | #ffc233 / #fff1c9 | quote section, captions, second card. Dark text |
| `--rose` / `--rose-tint` | #f9a8bb / #ffe4ea | film surround, third card. Dark text |
| `--tint` | #dff0ea | first card, founder card |
| `--orange` | #ff6a13 | logo and buttons only. Dark text |
| `--accent-ink` (was `--orange-ink`) | #0b5f5a | small text, icons, links |

`tone-orange` became `tone-teal` or `tone-marigold`. The film's "Technology" scene is teal.

## Platform style, 2026-12-16 (current; replaces everything above where they differ)

The owner asked for a site like DigitalOcean, JetBrains and Meta, and rejected concept pieces: threads, the laptop film, the X-ray scroll and
the build-your-app preview. Do not bring those back.

- **Frame:** slim teal notice bar, main bar with dropdown menus (`components/Header.tsx`, data in `lib/content/menus.ts`), link footer.
- **Type:** one family, Instrument Sans. H1 up to 59 px, H2 up to 40 px, text 16 px.
- **Colour:** white and `--paper-2`, 1 px `--line` borders. Brand colours only in service icons, picture backgrounds and the teal panel.
  Orange is the main button. No full-width colour sections.
- **Blocks:** `Tabs` (top and side), `Flow` (connection diagram), `.cat` catalogue, `.cards3`, `.plans`, `.line` process, `.hm-panel`.
- **Motion:** small only: tab change, packets on the diagram, hover. No pinned or scroll-driven sections.
- Every product picture is our own product with sample data and says so.
- Backups in `d:/Planorah Technologies/_backup/`: `web-xray-2026-12-16`, `web-devices-2026-12-16` and older ones.

## Home showpiece, 2026-12-16 (current for the home page; inner pages keep the platform style)

The owner asked for a bold home page with scroll effects built around eight disciplines (60 services). Stylesheet section 41.

- **Disciplines:** `CAPABILITIES` in `lib/content/services.ts`, one per area, in the owner's words: `items` (all 60), `services`
  (detail pages), `link` (Planorah Security at `/security/`). Menus, the services page and the home page read it.
- **Dark chapter:** `--abyss` #052725, `--mist` #bcd6d0, `--gold` #ffc233 with `--orange`. Display face Archivo at width 68
  (`.hx-d`), loaded with the `wdth` axis in `app/layout.tsx`.
- **Hero and close:** `components/home/FlutedLight.tsx`, a WebGL shader of orange light behind fluted glass (from the visiting card).
  Follows the pointer, pauses off screen, one still frame without motion, CSS fallback behind the canvas.
- **Wall:** every service in four drifting rows (`data-scroll="through"`), lit where it crosses the middle of the screen.
- **Stage:** `#disciplines`, pinned at 1000 px and wider with motion on, 85vh of scroll per discipline. Each panel has a demo in
  `components/home/Demos.tsx`, played by `--s` (steps use `.st` with `--at`). `StageScript` makes faded panels inert and turns
  `#d-<id>` links into a scroll to that discipline. Stacked everywhere else.
- Every demo uses sample data and its caption says so.

## Every page in the light, 2026-12-16 (current for the whole site)

The owner asked for the whole site, not only the home page. Stylesheet section 42.

- **Heads:** `PageHead` (every inner page), contact, the four insight articles and the 404 are dark (`.hx-top`) with the
  fluted light behind a scrim. The h1 words rise out of a mask (`Words` in `components/Blocks.tsx`); the head drifts up as it
  leaves (`data-scroll="leave"`). The header is clear over any `.hx-top` until the page moves.
- **Headings:** h1 and h2 everywhere use the condensed display face (Archivo, width 72; 68 in heads).
- **CTA band and footer:** the band at the foot of inner pages is a window onto the same light; the footer is `--abyss`.
- **Sun:** `lib/sun.ts` works out the sun over Ludhiana (NOAA approximation). The light is gold by day, deep orange low in the
  sky, a dim teal glow at night, and sits a little higher when the sun is high. Checked once a minute. The footer says so
  (`SunNote`). Preview any hour with `?sun=HH` (IST). Test: `tests/sun.test.mjs`.
- **Page changes:** `components/PageTransition.tsx` keys a React `<ViewTransition>` on the path: the new page fades in
  over the old one in 0.32 s. A ribbed-glass version was tried and removed at the owner's request (16 Dec 2026). Off without `html.motion`; browsers without view transitions swap.
  `data-scroll-behavior="smooth"` on `<html>` lets Next turn smooth scrolling off during a route change (without it a new page
  could open part-way down).
- **Films (Higgsfield, see `HIGGSFIELD_ASSETS.md`):** `components/home/LoopFilm.tsx` plays a forward-and-back loop in place of the
  fluted light: beams on the services head, dusk on the home close and contact head (those three do not follow the sun).
  Loops play only on screen; without motion every film is its poster. The brand film (`IntroFilm`) stays in the Why section.
  A film played by scroll after the home hero was tried and removed at the owner's request (16 Dec 2026).
- **Also:** the services hub has the service wall (`components/home/Wall.tsx`).

## Scroll on every page, 2026-12-16 (stylesheet section 43)

The owner kept the structure and asked for more scroll effects, some copy changes and small design changes. All of it follows `--p` or `.in` and rests finished without motion.

- **No ribs between sections:** light sections and the footer used to open through glass ribs; removed at the owner's request (16 Dec 2026).
  Section edges are plain.
- **Photos** (`.mask`) open through 26 px glass ribs, once. **Section h2s** (`data-rv`) rise out of a mask. Do not use `clip-path` to hide
  something that IntersectionObserver must reveal: a fully clipped element counts as off screen.
- **`Lit`** (`Blocks.tsx`): a paragraph that lights up word by word. One per page at most: the service problem, the case story, About.
- **`.hx-line`**: rules that fill in order (process, deliverables, use cases, industry problems).
- **Work:** a line runs from Before to After and the result lights up. **Industries:** sheets that stack (1000 px and wider, 720 px
  and taller); a sheet with a focused link comes to the front. **About:** scrolling travels down the 1891 map.
- **Articles:** a reading bar under the header, and the current section marked in the contents list.
- **Columns:** in a `.split`, the shorter column waits beside the longer one. **CTA band:** opens from a narrower window.
- **Light:** the shader keeps its hue at full strength, so midday is gold, not lemon.
- **Copy:** one process everywhere (`PROCESS`, six stages, rendered by `ProcessSteps`); the service pages used to say four steps.
