# SEO strategy

## Site structure

| Intent | Pages |
|---|---|
| Brand / overview | `/`, `/about/`, `/services/`, `/industries/`, `/work/`, `/insights/`, `/contact/` |
| Service (commercial) | `/services/{website-development, ecommerce-development, crm-development, custom-software-development, mobile-app-development, ai-automation, ai-voice-agents, whatsapp-automation, google-business-profile, tv-app-development}/` |
| Industry | `/industries/{manufacturing, retail, healthcare, education}/` |
| Proof | `/work/<slug>/` (labelled unverified until confirmed) |
| Informational | `/insights/<slug>/` (4 articles carried over from `/blog/`) |
| Legal | `/privacy-policy/`, `/terms/` |

Each service page answers one commercial query: the problem in the customer's words, what is built, where it fits,
how the project runs, the configured "from" price, FAQs, and related services. Industry pages link to the
services that matter for that industry; articles link to the matching service.

## Technical

- Static HTML for every route; trailing-slash canonical URLs from `NEXT_PUBLIC_SITE_URL` (`lib/seo.ts → pageMeta`).
- Unique title and description per page; Open Graph and Twitter cards with `public/assets/og-home.jpg`
  (1200×630) unless a page supplies its own image.
- `sitemap.xml` is generated from the content files, so a new service, industry, case or article appears
  automatically. `robots.txt` allows everything except `/api/`.
- 404 page is `noindex`, without a canonical.
- Breadcrumbs on every inner page, visible and as `BreadcrumbList`.
- Search Console verification through `NEXT_PUBLIC_GSC_VERIFICATION`.

## Structured data (JSON-LD)

| Type | Where | Notes |
|---|---|---|
| Organization | every page | name, logo, URL, contact point, sameAs Instagram |
| WebSite | every page | |
| WebPage | every page | |
| BreadcrumbList | inner pages | |
| Service | service pages | provider, area served, `offers.priceSpecification.minPrice` from `PRICING` only |
| Article | insight pages | headline, dates, image, author = organisation |
| ProfessionalService (a LocalBusiness subtype) with address | **off** | enabled by `NEXT_PUBLIC_LOCATION_VERIFIED=true` once address and hours match a verified Google Business Profile |

Deliberately absent: Review, AggregateRating, testimonials, and FAQPage markup on pages where the answers are
marketing claims. Nothing in the markup is not also visible on the page.

## Migration from the previous site

`../vercel.json` holds permanent redirects so earlier URLs keep their equity:

- old service slugs (`/services/websites/`, `/services/crm/`, `/services/mobile/`, `/services/tv/`,
  `/services/google/`, `/services/integrations/`) → the new service pages
- `/blog/` and `/blog/<slug>/` → `/insights/` and `/insights/<slug>/`
- `/privacy/` → `/privacy-policy/`; `/process/` → `/about/#process`; `/faq/` → `/contact/#faq`;
  `/punjab/` → `/about/` (a thin location page was removed rather than rebuilt as a doorway page)
- legacy `.html` addresses → clean URLs

After launch: submit the new sitemap in Search Console, watch Coverage for 404s for four weeks, and keep the
redirects for at least a year.

## Local search

Google Business Profile is a service on the site and the main local lever. Keep the business name, phone and
website identical across the profile, the site footer and social profiles. When the profile is verified, set
`NEXT_PUBLIC_LOCATION_VERIFIED=true` and confirm the address and hours in `lib/site.ts`.

## Content plan (suggested, not yet written)

One article per primary service answering a cost or comparison question buyers ask before contacting anyone,
e.g. CRM vs spreadsheets for a 10-person sales team; what WhatsApp Business API costs to run; choosing between
an online store platform and a custom build. Publish only with real figures and sources.
