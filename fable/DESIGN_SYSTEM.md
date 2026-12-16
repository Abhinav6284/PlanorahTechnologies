# The town that ran on paper

The Planorah site (16 December 2026, at the owner's request: "a fully animated crazy website",
all decisions left to us). It began as a copy of `../web` and keeps its pages, copy, prices, forms and server code.

**The idea.** A fable. A town made of blank card runs everything on paper. An orange bicycle (Planorah) rides in; where it passes, houses
fold up and take colour. Eight chapters, one per discipline, from dawn to the next dawn. Then the camera rises and the island turns out to
be the logo, because the road and the ground are drawn from the mark itself. Moral: "Paper is a fine thing to build a town from. It is a
poor thing to run one on."

## How it works

| Part | File |
|---|---|
| The road (shape of the mark), the eight stops, how far colour has spread | `lib/town/path.ts` |
| Paper: the material that folds up and takes colour (one shader, also for shadows) | `lib/town/paper.ts` |
| Model kit: boxes, rolls, cut-outs, printed panes, merged into one mesh | `lib/town/kit.ts` |
| What stands in town | `lib/town/build.ts`; shop signs and letters `lib/town/prints.ts` |
| Parts that move (gears, balloons, gate, phone, big wheel, crane, birds) | `lib/town/loose.ts` |
| Bicycle and rider | `lib/town/rider.ts` |
| Sky, light, sea, land, camera; `SHOTS` and `DAY` are the tables to edit | `lib/town/scene.ts` |
| Which street each page looks at | `lib/town/views.ts` |
| The opening: green glass panels that turn under the pointer and open onto the town as you scroll | `components/home/GlassDoors.tsx`, `.gl` in `app/fable.css` |
| The canvas behind every page, and scroll to ride | `components/town/Town.tsx`; the small map and bell `RideMap.tsx` |
| The story text | `lib/content/fable.ts` |
| Look | `app/fable.css`, on top of `app/globals.css` |

- One canvas for the whole site, fixed behind the content, drawn only while a `[data-view]` part of the page is on screen.
- Home: elements with `data-stop` tie scroll positions to places on the road. `u` is 0 to 1 round the town.
- Other pages: `VIEWS` gives a place and a camera. Changing page is a ride there. An unknown address shows the town as blank paper.
- `front` is how far the town has stood up, `ink` how far it has taken colour (`inkAt` spreads it at each stop; tested).
- In development `window.town` is the engine: `town.state`, `town.info()`.

## Green first, town by choice (17 December 2026, owner's request)

Everyone gets the green opening and the normal page. `See our 3D town` (`components/town/TownSwitch.tsx`) loads the town and opens the doors;
it is hidden on devices that would run it badly (`?town=1` shows it anyway). `html.town-on` is the switch for all styles and drawing. A reload goes back to green.
With motion off a small bar (`components/MotionAsk.tsx`) offers to turn the effects on, once; the answer is remembered.
The panels still turn under the pointer, because the visitor causes it; everything else stays still.

## Rules

- Everything is made in code from card shapes: no models or downloaded textures. Colours come from `C` in `kit.ts` (the logo's four plus support).
- Type: Anek (Ek Type, Mumbai), one variable family for Latin and Gurmukhi. Headlines are 800 weight, slightly narrow.
- Things stand up from a hinge at the bottom with a small spring (`--up`): words, cards, pictures, houses. Nothing else bounces.
- Words sit on white cards in front of the town, never straight on it, except the opening and the moral.
- Fluted glass only in the opening (owner's request, 17 December 2026: the 3D effect first, then the town). No threads.
- The town is fiction and the page says so. Services, prices and links are real and come from the shared content files.

## Without motion or WebGL

With motion off each page shows one still picture and the chapters become plain cards. Without WebGL the body shows a dawn sky.

## Live site

Since 16 December 2026 this folder is the live site: `../vercel.json` installs and builds `fable/` and `../api/inquiry.mjs` uses
`fable/server`. `../web` is the previous site, kept for reference. To go back, point those two files at `web` again (or use
"Instant Rollback" in Vercel).
