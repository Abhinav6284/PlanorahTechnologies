# Deployment

The site is static HTML in `web/out/` plus one function for `POST /api/inquiry`. Two supported setups.

## A. Vercel (current setup)

`../vercel.json` already configures the project from the repository root:

- install `cd web && npm ci && cd ../security && npm ci`, build `cd web && npm run build`, output `web/out`
- the function `api/inquiry.mjs` (imports `web/server/inquiry-core.mjs`; `includeFiles: web/server/**`, 10 s max)
- redirects from the previous site's addresses

Steps:

1. Create the database (Neon, Supabase, Vercel Postgres or any PostgreSQL 13+) and run `web/server/schema.sql`
   once. Set `DATABASE_URL` (and `PGSSL=no-verify` only if the provider requires it).
2. Optionally set `INQUIRY_WEBHOOK_URL` (+ `INQUIRY_WEBHOOK_SECRET`) to receive each inquiry by email, Slack or
   CRM through Make, Zapier or n8n. With both set, the inquiry is stored **and** delivered; success needs either.
3. Set `IP_HASH_SALT` (random) and `ALLOWED_ORIGINS` (the production origins).
4. Set any `NEXT_PUBLIC_*` overrides from `.env.example`, then redeploy (they are baked in at build).
5. After deploy: submit the contact form once and confirm the row or webhook arrived; open `/sitemap.xml`,
   `/robots.txt`, an old address such as `/blog/` (should 308 to `/insights/`), and `/security/`.

If neither `DATABASE_URL` nor `INQUIRY_WEBHOOK_URL` is set, the function answers 503 and the form shows the
WhatsApp, phone and email fallbacks. It never pretends to have received an inquiry.

## B. Any Node host or VPS

```bash
cd web && npm ci && npm run build
cp .env.example .env    # fill in; then export the variables (e.g. via systemd EnvironmentFile)
NODE_ENV=production TRUST_PROXY=1 node server/serve.mjs     # PORT defaults to 3200
```

`server/serve.mjs` serves `out/` with Brotli/gzip compression, long-lived caching for hashed assets, security
headers and the 404 page, and handles `/api/inquiry`. Put it behind Nginx or Caddy for TLS. The redirects in
`vercel.json` must be recreated in the proxy if this setup replaces Vercel.

## C. Static-only host (no server)

Upload `out/`. Set `NEXT_PUBLIC_INQUIRY_ENDPOINT` at build time to an inquiry endpoint hosted elsewhere (for
example the Vercel function from setup A). Without one the form will show its error fallbacks.

## Media

  (sharp; AVIF + WebP, the phone crop and the OG image).

## Rollback

Every deploy is a full static build; roll back by redeploying the previous build in Vercel. The database table
only grows; no migration runs on deploy.
