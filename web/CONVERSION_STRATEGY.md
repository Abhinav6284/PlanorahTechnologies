# Conversion strategy

## The path

1. **Hero**: what Planorah does in one line, with a primary action ("Let's build your next move" → `/contact/`)
   and a secondary one ("Explore our capabilities" → `#capabilities`).
2. **Offer**: services with starting prices straight after the hero, each with its own quote button.
3. **Proof**: software we built and run ourselves, with real screens and honest status labels.
4. **Offer**: five capability areas with configured "from" prices.
5. **Self-diagnosis**: the assessment gives a specific first move and next move without asking for contact details,
   then hands over to the form with the service and a summary pre-filled.
6. **Proof and process**: case summaries (disclosed as unverified) and the six-step process with what the client
   receives at each step.
7. **Close**: the short form, plus WhatsApp, phone and email for people who would rather not fill in a form.

On phones a fixed bar keeps WhatsApp, Call and Get a quote one tap away.

## The form

- **"Get a quote" popup** (`components/QuoteDialog.tsx`, `QuoteSteps.tsx`): four questions (service, what it should include, budget and
  timing, contact). Opens from any link marked `data-quote`; on a service page the first answer is already filled in. Without JavaScript
  the link goes to `/contact/`. The options per service are in `lib/content/quote.ts`. Events use `location: quote_dialog`.
- The one-page form is short by default: name, phone or email, service, requirement. Budget and timeline appear behind "Add budget
  and timeline (optional)".
- Pre-fill from links: `/contact/?service=CRM%20development&from=assessment&note=…`.
- Client validation with inline messages and focus on the first error; the server validates again with Zod.
- Spam protection without a captcha: hidden honeypot field, minimum fill time (2.5 s), per-IP rate limit
  (5 per 10 minutes, in memory and checked again against the database), optional origin allow-list.
- **Success is shown only after the server returns 201**, meaning the inquiry was emailed, stored in PostgreSQL or
  accepted by the webhook. Any other result shows a specific message and the WhatsApp, phone and email fallbacks.
- Each inquiry stores first-touch and last-touch attribution (UTM parameters, gclid/fbclid, referrer, landing
  page) captured by `lib/attribution.ts`, plus the page and assessment summary.

## Analytics events

Sent to `dataLayer` (GA4 via gtag, or GTM). `lib/analytics.ts` strips any key or value that looks like personal
data; no name, email, phone number or free text is ever sent.

| Event | Fired when | Parameters |
|---|---|---|
| `hero_cta_click` | a hero button is clicked | `label` (primary/secondary) |
| `service_view` | a service page is viewed | `service` |
| `service_cta_click` | a link to a service or a service CTA is clicked | `service` / `label`, `location` |
| `whatsapp_click` | any `wa.me` link | `location` |
| `phone_click` | any `tel:` link | `location` |
| `assessment_started` | first answer | |
| `assessment_completed` | fourth answer | `stage`, `service`, `industry` |
| `lead_form_started` | first input in a form | `location` |
| `lead_form_submitted` | server confirmed (201) | `service`, `location`, `has_budget`, `has_timeline` |
| `lead_form_error` | validation, server or network error | `reason`, `fields` (names only), `location` |
| `case_study_view` | a case page is viewed | `case_study` |

Mark `lead_form_submitted`, `whatsapp_click` and `phone_click` as key events in GA4.

## Consent

Consent Mode v2 defaults everything to denied before any tag loads. `NEXT_PUBLIC_CONSENT_MODE`:
`banner` (default: Google's tag loads and stays cookieless until the visitor accepts), `strict` (no Google script
until the visitor accepts) or `off`. The choice is remembered in localStorage. To keep the first render and first
tap fast, the tag loads on the first interaction or after 10 seconds; visitors who leave within 10 seconds
without interacting are not counted.

## Experiments

`lib/experiments.ts` defines four tests, all **off**: hero headline, primary CTA text, form length, and service
page positioning. Turn one on by setting `enabled: true`; visitors are bucketed once (stable random id), an
`experiment_exposure` event is sent, and `useVariant(id)` returns the variant. Run one test at a time and decide
on `lead_form_submitted` per visitor, not clicks.

## What to watch

- Form start → submit rate, and `lead_form_error` by `reason` (a rise in `server` or `not_configured` means
  delivery is broken).
- Assessment completion rate, and how many completions reach the form.
- WhatsApp and phone clicks by `location`, since many visitors in this market prefer them to forms.
