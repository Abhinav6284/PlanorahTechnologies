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
