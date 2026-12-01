# Planorah Security — website

Marketing site for Planorah Security, an initiative by Planorah Technologies.
Next.js 16 (App Router, Turbopack) · TypeScript · Tailwind CSS v4 · Framer Motion. A static export served at
**https://www.planorahtechnologies.com/security/** (`basePath: "/security"` in `next.config.ts`).

You normally don't deploy this folder on its own: `npm run build` in `../web` builds it and copies `out/` into the
main site's `out/security/`. Links inside this app go through `next/link`, which adds `/security` automatically;
plain `<a href>` links do not, so use them only for addresses outside this app (such as `/` for the main site).

## Run

```bash
npm install
npm run dev        # http://localhost:3000/security
npm run build      # writes out/ (static)
```

## Where things live

| To change | Edit |
|---|---|
| Colours, type, glow and grain utilities | `src/app/globals.css` (`@theme` tokens) |
| Email, phone, address, domain, nav, the six services | `src/lib/site.ts` |
| Its pages in the main sitemap | `../web/app/sitemap.ts` |
| Homepage sections | `src/components/sections/*` |
| The hero product visual (three switchable views) | `src/components/HeroVisual.tsx` |
| Data map and erasure-flow interface fragments | `src/components/Fragments.tsx` |
| DPDP timeline (positions are proportional to real dates) | `src/components/DpdpTimeline.tsx` |
| Readiness check questions and scoring | `src/components/ReadinessCheck.tsx` |
| Pages | `src/app/<route>/page.tsx` |

## Before launch

- The contact form and readiness check open the visitor's email app (`mailto:`). Wire them to a form
  backend or booking tool (Cal.com, etc.) if you want submissions captured on the server.
- Sample content to confirm: engagement lengths, "free 30-minute consultation", the four-week assessment
  plan, and the 24-month enquiry retention in the privacy policy.
- Have counsel review `/privacy`, `/terms` and the DPDP guide. DPDP dates and penalty ceilings were
  checked against public reporting of the Act and the DPDP Rules, 2025 (notified Nov 2025).
- Interface screens use a "Sample SaaS" workspace with sample data; they are concepts, not a customer.
