# Deployment

The site is static HTML in `fable/out/` plus one function for `POST /api/inquiry`. Two supported setups.

## A. Vercel (current setup)

`../vercel.json` already configures the project from the repository root:

- install `cd fable && npm ci && cd ../security && npm ci`, build `cd fable && npm run build`, output `fable/out`
- the function `api/inquiry.mjs` (imports `fable/server/inquiry-core.mjs`; `includeFiles: fable/server/**`, 10 s max)
- redirects from the previous site's addresses

Steps:

1. **Email.** Set `SMTP_USER` (the sending mailbox), `SMTP_PASS` (a Gmail app password: turn on 2-Step Verification, then
   https://myaccount.google.com/apppasswords) and `INQUIRY_TO` (who receives requests) in Vercel, Project, Settings,
   Environment Variables. Each request arrives as an email with the visitor as the reply address. This alone is enough to launch.
2. Optional: create a database (Neon, Supabase, Vercel Postgres or any PostgreSQL 13+) and run `fable/server/schema.sql`
   once. Set `DATABASE_URL` (and `PGSSL=no-verify` only if the provider requires it).
3. Optionally set `INQUIRY_WEBHOOK_URL` (+ `INQUIRY_WEBHOOK_SECRET`) to send each inquiry to Slack or
   a CRM through Make, Zapier or n8n. Everything that is set runs; success needs at least one of them.
4. Set `IP_HASH_SALT` (random) and `ALLOWED_ORIGINS` (the production origins).
5. Set any `NEXT_PUBLIC_*` overrides from `.env.example`, then redeploy (they are baked in at build).
6. After deploy: use "Get a quote" once and confirm the email arrived; open `/sitemap.xml`,
   `/robots.txt`, an old address such as `/blog/` (should 308 to `/insights/`), and `/security/`.

If none of `SMTP_PASS`, `DATABASE_URL` and `INQUIRY_WEBHOOK_URL` is set, the function answers 503 and the form shows the
WhatsApp, phone and email fallbacks. It never pretends to have received an inquiry.

## B. Any Node host or VPS

```bash
cd fable && npm ci && npm run build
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
