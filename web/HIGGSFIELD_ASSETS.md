# Higgsfield assets

## In use: "devices" set, 16 December 2026

Originals: `scripts/studio/higgsfield/devices/` (not in git). Stills: `gpt_image_2_6`, 2k, high. Device screens were generated plain
green; real screenshots of our own products were placed on them here. The places are illustrations, not our office and not clients.

| File | Job | Used for |
|---|---|---|
| hero-end | 2c47a860 | hero, open laptop and phone: Planorah Attendance |
| hero-start | b8a70f55 | first frame of the film |
| hero.mp4 | e0320970 | the laptop opens, 5 s, `cinematic_studio_video_v2` pro |
| office | ce458fa4 | Websites panel, page heads: Planorah Security |
| factory | 56229ae0 | CRM and software panel, page heads: Planorah Attendance |
| bakery | c84cfa2e | Google Business Profile panel, page heads: Review QR |

Only office, factory and bakery are on the site now (`public/assets/scene/`). The hero film and its stills were removed with the laptop hero. A textile set made the same day was rejected and removed from the site.

## Older set (no longer used)

> Not used since the white and orange redesign (15 December 2026). The files are in the dark-version backup.


The cinematic dark redesign uses six stills and one video loop generated with Higgsfield on 13 December 2026,
with the owner's approval to spend up to about 34 credits.

| Fact | Value |
|---|---|
| Plan | Basic |
| Balance before | 50.84 credits |
| Spent | **19.5 credits** (6 stills × 2 + 1 video × 7.5) |
| Balance after (checked 14 December 2026) | 31.34 credits |

The earlier "P sculpture" specification is retired: the owner rejected that direction, and nothing from it is
used on the site. (The P renders were made locally in three.js and cost no credits. They were moved out of
the project, not deleted.)

## What was generated

All stills use `gpt_image_2_6`, 16:9, quality high, resolution 2k (2 credits each, delivered at 2688 × 1520).
The originals are kept in `scripts/studio/higgsfield/`, which is ignored by git because each PNG is 4–6 MB.

| File | Job | Used for | Prompt (abridged) |
|---|---|---|---|
| `engine.png` | 85ca13ab-5f17-48e2-9509-cff1f2467667 | home hero still (LCP and fallback for the WebGL engine), portrait crop on phones, OG image, close section, page heads of About and Services | Five interlocking concentric rings of brushed titanium and black anodised aluminium, each edged with coral light, tilted like a gyroscope, on a polished black floor; subject on the right third |
| `studio.png` | fdadbdbc | capability 01 Digital experiences, Insights page head, service pages in area 1 | Dark design studio at night, ultrawide monitor with an abstract orange layout, glow spilling across the desk |
| `dashboard.png` | c7af7274 | capability 02 Business software, Work page head, area 2 service pages | Tablet on brushed steel showing an abstract orange dashboard, no readable text |
| `phone.png` | 91f2d6e5 | capability 03 Mobile applications, area 3 service pages | Frameless smartphone on polished black stone, abstract orange interface |
| `gears.png` | 1eced2fc | capability 04 AI and automation, case-study page heads, area 4 service pages | Macro of titanium gears meshing, coral light tracing the teeth |
| `city.png` | d26074e1 | capability 05 Digital growth, Industries pages, area 5 service pages | Aerial night city, main roads traced in coral light converging to one point |

Every prompt ended with "No text, no logos, no people" (or a close equivalent). The full prompts are in the
session log; ask before regenerating, since each job costs credits.

**Video.** `engine-loop.mp4`, job 94f83836-b397-4547-bfef-e7cd03248671: `cinematic_studio_video_v2`, mode `pro`,
5 s, 16:9, sound off, speed ramp linear, with `engine.png` as both the start and the end image so it loops.
It cost 7.5 credits. Prompt: "Locked-off camera with an extremely slow push-in. The five concentric titanium rings
of the engine rotate slowly and smoothly on their own axes like a gyroscope, each at a different speed, their thin
orange-coral light edges pulsing gently. Drifting haze moves through the warm rim light, reflections shimmer on the
polished black floor. Calm, precise, premium, cinematic. No text, no people, no camera shake."

## Processing

`npm run assets:hero` (`scripts/optimize-media.mjs --hero`) reads the originals and writes:

- `public/assets/cine/{name}-{800,1200,1600,2400}.{avif,webp}` for all six stills;
- `public/assets/cine/engine-portrait-{560,840}.{avif,webp}` (a 3:4 crop centred on the engine, for phones);
- `public/assets/og-engine.jpg` (1200 × 630);
- a copy of the loop at `public/assets/cine/engine-loop.mp4`.

The 2400 px `city` AVIF (251 KB) and `gears` WebP are above the 200 KB target. They are only requested on wide,
high-density screens. The video is 4.7 MB and could not be re-encoded here because FFmpeg is not installed.
`CloseVideo` only requests it on desktop (900px and wider), near the closing section, never on reduced motion or
Save-Data. With FFmpeg, `scripts/encode-video.sh` can make smaller WebM/MP4 files; then point
`components/CloseVideo.tsx` at them.

## Honesty

These are illustrations of the kind of work Planorah does. They are not client projects, client products,
screenshots of shipped software or photographs of the office, and the site does not present them as such.
Alt texts (in `lib/cine.ts`) describe what is in each picture.

## In use: "glass" films, 16 December 2026

The owner chose three short films and topped up the account (budget about 35 credits; spent 33). Originals:
`scripts/studio/higgsfield/films/` (not in git). Stills: `gpt_image_2_6`, 16:9, 2k, high, 2 credits each. Films:
`cinematic_studio_video_v2`, pro, 6 s, sound off, linear speed, opening on the still, 9 credits each. All abstract: no text,
no logos, no people.

| File | Still job | Film job | Used for |
|---|---|---|---|
| (removed) glass | 031a6994 | 13233cae | was on the home page after the hero, played by scroll; the owner did not like it, removed the same day. Original kept in the films folder |
| beams-loop.mp4, beams-poster.webp | f46dfaf6 | d3c73e40 | services page head (`PageHead film`) |
| dusk-loop.mp4, dusk-poster.webp | f08c4c42 | 92d3b835 | home close and contact head (`LoopFilm`) |

Encodes: loops at 1280 px played forward then backward so the seam does not show (`[0:v]split[a][b];[b]reverse[r];[a][r]concat`).
Posters are the first frame, cwebp q72.
