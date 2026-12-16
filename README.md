# Planorah Technologies — website

> **The live site is now the Next.js version in [`fable/`](fable/README.md)** (the one before it is in [`web/`](web/README.md)) (with Planorah Security from
> [`security/`](security/) at `/security/`). Vercel builds it using the root `vercel.json`, which also redirects
> the old `.html` addresses to the new clean ones. The plain-HTML site described below stays in the repository
> for reference but is no longer deployed.

> **Planorah Attendance** (the office attendance app for `employee.planorahtechnologies.com`) is a
> separate Next.js app in [`attendance/`](attendance/README.md), deployed as its own Vercel project.

Static multi-page site. The published pages are plain HTML sharing one stylesheet and one
script; nothing needs compiling to deploy. The design is taken from the Planorah visiting card:
black, orange light through fluted glass, the geometric wordmark, the P, and condensed capitals.

## Run it locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

You can also double-click `index.html` — all links are relative.

## Edit, then rebuild

The pages are generated from sources in `.build/` so the header, footer, picture credits and the
glass light stay identical everywhere. Edit the source, not the built page:

| To change | Edit |
|---|---|
| A page's content (home, work, process, about, contact, FAQ, 404, privacy, terms, services hub) | `.build/pages/<name>.html` |
| The six service pages | the data in `.build/services.py` (one template, six entries) |
| Header, footer, fonts, address, Instagram, domain | `.build/build.py` (`ADDRESS`, `INSTAGRAM`, `EMAIL`, `SITE` at the top) |
| Every style | `assets/planorah.css` |

Then rebuild and check:

```bash
python3 .build/build.py   # writes every .html page
python3 .build/check.py   # links, duplicate ids, unknown classes, scripts, form ids
```

In a page source, `{R}` becomes the path back to the site root, and `{WA}`, `{ARROW}`,
`{EMAIL}`, `{ADDRESS}` and `{INSTAGRAM}` are filled in by the build.

## WhatsApp number and email

The WhatsApp number used by every WhatsApp link, the form and the floating button lives at the top
of `assets/planorah.js`:

```js
var PLANORAH = {
  whatsapp : "917710223342",                    // country code + number, digits only
  email    : "planorahtechnologies@gmail.com",
  company  : "Planorah Technologies"
};
```

The `tel:` link and the number printed in the page sources are written into `.build/pages/` and
`.build/build.py` — search and replace there if the number changes, then rebuild.

## The light and the 3D device

- **Fluted glass** (`glassAll` in `assets/planorah.js`): a small WebGL shader that draws orange and
  red light refracted through vertical glass flutes, drifting slowly and following the pointer. It
  sits behind the home hero, the services list, the live device, the contact section, and every
  inner page's opening and closing sections (`<canvas class="glass" data-glass="left|right">`).
  Without WebGL the same light is drawn in CSS (`.no-gl .glassy`).
- **Your name on every screen** (home page, `.wave` in `assets/planorah.js`): a pinned section where the
  scroll plays an example WhatsApp conversation with Planorah (website → phone → tablet → TV → watch). Beside
  it one device takes the shape of each screen and its screen is built top to bottom over a blueprint grid.
  The chat's compose bar is the business-name box; its send button opens WhatsApp with the message written.

Both pause when off screen. Scrolling is smoothed with Lenis (loaded from jsDelivr). Motion stays on even
when a visitor's device asks for reduced motion; set `respectReducedMotion: true` in `PLANORAH` at the top
of `assets/planorah.js` to switch it off for those visitors instead.

## Pictures

All photographs are real pictures from Wikimedia Commons, downloaded into `assets/img/` with their
licences in `assets/img/credits.json`. The build prints a credit line for each picture in the footer
of the page that uses it. They show Ludhiana, Punjab and the history of screens — never a client's
project — so swap in your own project photographs when you have them.

## Deploy

Upload the whole folder (the `.build/` and `.taste-skill/` folders are not needed on the server).

| Host | How |
|---|---|
| Netlify | Drag the folder onto the Netlify dashboard |
| Vercel | `vercel deploy` in this folder, or connect the repo |
| Cloudflare Pages | Connect the repo, leave the build command empty, output dir `/` |
| cPanel / shared hosting | Upload the folder contents into `public_html` |

Point the host's 404 handler at `404.html`.

## Before going live

- [x] Confirm the phone number: +91 77102 23342
- [ ] Set the real Google Place ID in the "Write a review" link on `contact.html`
- [ ] **Replace the six case studies on `work.html`** — they are illustrative, written before real projects were supplied
- [ ] **Check `12` projects shipped** and `2–5` team size against reality
- [ ] Review pricing ranges on the six service pages before quoting from them

## Search (SEO) and the blog

Search tags are generated by `.build/seo.py` on every build — nothing in a page's `<head>` is edited by hand:

- **Title and description** come from the `<!--meta {...} -->` line at the top of each page source
  (service pages: `title=` and `desc=` in `.build/services.py`).
- **Structured data** (JSON-LD): the business — address, phone, hours, cities served, services — on
  every page, plus breadcrumbs, the service and its price range, articles, and any questions and answers
  on the page. Change the business details at the top of `.build/seo.py`.
- **Open Graph / Twitter** tags with `assets/og.jpg` (articles use their own photo), and `assets/logo.png`.
- **`sitemap.xml`** is rewritten on every build with every indexable page. `404.html` is marked `noindex`.

**Adding a blog post:** copy one of `.build/pages/blog-*.html`, give it a new `"path": "blog/your-slug.html"`,
title, description, `h1` and `article` date/image, write the article, add a card for it to
`.build/pages/blog-index.html`, and rebuild. The sitemap and the article's structured data follow.

**After going live, outside the code:** verify the site in Google Search Console and submit
`https://www.planorahtechnologies.com/sitemap.xml`; create and verify the Google Business Profile with the same
name, address and phone as the site; and ask happy clients for Google reviews.

## Analytics

Google Analytics 4 (`G-6SPV5MMPMT`) is in the `<head>` of every page, written by `.build/build.py`.
`privacy.html` documents it. If you remove or change the tag, update that page to match.
