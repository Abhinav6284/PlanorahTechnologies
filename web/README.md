# Planorah Technologies — Next.js site

The same website as the plain-HTML version in the folder above, rebuilt as a Next.js (App Router, TypeScript)
project. It builds to a **static export**, so it deploys exactly like the HTML site did — no server needed.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000, reloads as you edit
npm run build      # writes the finished site to out/
npm run preview    # serves out/ locally to check the build
```

## Deploy

Upload the contents of `out/` to any static host, or connect the repository and set:

| Host | Setting |
|---|---|
| Vercel | Root directory `web`; framework Next.js (it detects the static export) |
| Netlify / Cloudflare Pages | Base directory `web`, build command `npm run build`, publish directory `web/out` |
| cPanel / shared hosting | Run `npm run build`, upload the contents of `out/` into `public_html` |

Point the host's 404 page at `404.html`.

### Planorah Security at /security/

`npm run build` also builds the Planorah Security site from `../security` (its own Next.js app) and copies its
export into `out/security/`. One upload serves both: `planorahtechnologies.com/` and
`planorahtechnologies.com/security/`. On Vercel, keep "Include files outside the root directory" switched on so
the build can see `../security`. `npm run build:main` builds the main site alone.

`scripts/flatten-prefetch.mjs` runs last. It works around a Next 16.4 static-export quirk in which link
prefetches 404, and only adds files.

**security.planorahtechnologies.com** should be a 301 redirect to `https://www.planorahtechnologies.com/security/`,
so search engines see one address. Add a DNS record for `security` pointing at the same host, then add the
redirect in the host:

| Host | Redirect |
|---|---|
| Vercel | Add the `security` domain to the project and set it to redirect to `www.planorahtechnologies.com/security` |
| Netlify | Add the domain, then in `_redirects`: `https://security.planorahtechnologies.com/* https://www.planorahtechnologies.com/security/:splat 301!` |
| Cloudflare | A Redirect Rule: hostname equals `security.planorahtechnologies.com` → `https://www.planorahtechnologies.com/security/` + path, 301 |
| cPanel | Domains → Redirects: `security.planorahtechnologies.com` → `https://www.planorahtechnologies.com/security/`, permanent |

## Where things live

| To change | Edit |
|---|---|
| Phone, WhatsApp, email, address, Instagram, menu and footer links | `lib/site.ts` |
| A page's words and layout | `app/<page>/page.tsx` (the home page is `app/page.tsx`) |
| A page's title and description | the `info` object at the top of that page |
| Questions and answers on a page | the `items` list given to `<Faq>` — the answers on the page and the FAQ data for Google come from that one list |
| The business details Google reads (hours, cities served, services) | `lib/seo.ts` and `lib/site.ts` |
| Every style | `app/globals.css` |
| Header, footer, forms | `components/` |
| Photos | `public/assets/img/` (each JPEG has 480/800/1200px WebP copies beside it) |

Pages use clean addresses with a trailing slash: `/services/websites/`, `/blog/website-cost-ludhiana-punjab/`.

## What each part does

- `components/Header.tsx` — the menu, the current page marked, and the header taking the colour of what it passes over.
- `components/Motion.tsx` — smooth scrolling (Lenis) and the staggered entrances; set `RESPECT_REDUCED_MOTION` there
  to switch motion off for visitors whose device asks for less.
- `components/AskForm.tsx`, `components/EnquiryForm.tsx` — the home and contact forms; both open WhatsApp with the
  message written. `?service=CRM` on the contact address preselects the service.
- `components/Crumbs.tsx`, `components/Faq.tsx`, `components/JsonLd.tsx` — breadcrumbs, questions and answers, and
  the structured data for search engines.
- `app/sitemap.ts`, `app/robots.ts` — written into `out/` on every build.

## Adding a blog post

Copy one folder in `app/blog/`, rename it to the new address, change its `info` (title, description, date, image)
and the article, then add a card for it in `app/blog/page.tsx` and its address to `app/sitemap.ts`.
