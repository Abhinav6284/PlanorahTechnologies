/* ══════════════════════════════════════════════════════════════
   Inquiry handling, framework-neutral. Used by:
     - api/inquiry.mjs        (Vercel serverless function, repo root)
     - web/server/serve.mjs   (self-hosted Node server)
   It validates with Zod, filters spam, rate-limits, then emails the team over SMTP, stores in PostgreSQL
   and/or calls a webhook, and only reports success when at least one of those actually succeeded.
   ══════════════════════════════════════════════════════════════ */
import { z } from 'zod';
import { createHash, createHmac, randomUUID } from 'node:crypto';
import { appendFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Keep in step with lib/inquiry.ts (tests/inquiry.test.mjs compares the lists). */
export const SERVICE_OPTIONS = [
  'Website development', 'E-commerce development', 'CRM development', 'Custom software', 'Mobile app development',
  'AI and workflow automation', 'AI voice agents', 'WhatsApp automation', 'Google Business Profile', 'TV app development',
  'AI agents and chatbots', 'Cloud and DevOps', 'SEO and digital marketing', 'Technology consulting', 'Cybersecurity and data privacy',
  'Not sure yet',
];
export const BUDGETS = ['', 'Under ₹50,000', '₹50,000 – ₹2,00,000', '₹2,00,000 – ₹5,00,000', 'Above ₹5,00,000', 'Not sure yet'];
export const TIMELINES = ['', 'As soon as possible', 'Within 1–3 months', 'Within 3–6 months', 'Just exploring'];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const short = (max) => z.string().trim().max(max);
const attributionSchema = z.object({
  utm_source: short(120), utm_medium: short(120), utm_campaign: short(120), utm_term: short(120), utm_content: short(120),
  gclid: short(200), fbclid: short(200), referrer: short(300), landing_page: short(200), first_seen: short(20),
}).partial().nullable().optional();

export const inquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(80),
  business: z.string().trim().max(120).optional().default(''),
  contact: z.string().trim().min(5, 'Please enter a phone number or email.').max(120)
    .refine((v) => EMAIL_RE.test(v) || /^\+?[\d\s()-]{7,20}$/.test(v) && v.replace(/\D/g, '').length >= 7 && v.replace(/\D/g, '').length <= 15,
      'Please enter a valid phone number or email address.'),
  service: z.enum(SERVICE_OPTIONS),
  requirement: z.string().trim().min(10, 'Please tell us a little more (at least 10 characters).').max(2000),
  budget: z.enum(BUDGETS).optional().default(''),
  timeline: z.enum(TIMELINES).optional().default(''),
  page: short(200).optional().default(''),
  assessment: short(300).optional().default(''),
  attribution: z.object({ first: attributionSchema, last: attributionSchema }).partial().optional(),
  // spam controls
  company_website: z.string().max(200).optional().default(''), // honeypot: must stay empty
  elapsed_ms: z.number().int().nonnegative().optional().default(0),
});

const RATE = { windowMs: 10 * 60 * 1000, max: 5 };
const hits = new Map(); // best effort per instance; the database check below is the durable one

function rateLimited(key) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < RATE.windowMs);
  list.push(now); hits.set(key, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < RATE.windowMs)) hits.delete(k);
  return list.length > RATE.max;
}

const env = (k) => (process.env[k] || '').trim();
const hashIp = (ip) => createHash('sha256').update((env('IP_HASH_SALT') || 'planorah') + ':' + (ip || '')).digest('hex').slice(0, 32);

let pool;
async function db() {
  if (!env('DATABASE_URL')) return null;
  if (!pool) {
    const { default: pg } = await import('pg');
    pool = new pg.Pool({
      connectionString: env('DATABASE_URL'), max: 3, idleTimeoutMillis: 10000, connectionTimeoutMillis: 5000,
      ssl: env('PGSSL') === 'disable' ? false : { rejectUnauthorized: env('PGSSL') !== 'no-verify' },
    });
  }
  return pool;
}

async function deliver(payload) {
  const url = env('INQUIRY_WEBHOOK_URL');
  if (!url) return null;
  const headers = { 'content-type': 'application/json' };
  if (env('INQUIRY_WEBHOOK_SECRET')) { const body = JSON.stringify(payload); headers['x-planorah-signature'] = 'sha256=' + createHmac('sha256', env('INQUIRY_WEBHOOK_SECRET')).update(body).digest('hex'); }
  try {
    const res = await fetch(url, { method: 'POST', headers, body: JSON.stringify(payload), signal: AbortSignal.timeout(6000) });
    return res.ok;
  } catch { return false; }
}

/** The email the team receives. Plain text: phone numbers and links are tappable in any mail app. */
function emailText(r) {
  const digits = (r.phone || '').replace(/\D/g, '');
  const rows = [
    ['Service', r.service], ['Name', r.name], ['Business', r.business], ['Phone', r.phone], ['Email', r.email],
    ['WhatsApp', digits.length >= 10 && `https://wa.me/${digits.length === 10 ? '91' + digits : digits}`],
    ['Budget', r.budget], ['Timeline', r.timeline],
  ];
  const t = r.attribution?.last?.gclid ? r.attribution.last : r.attribution?.first;
  const from = t?.gclid ? `Google Ads${t.utm_campaign ? `, ${t.utm_campaign}` : ''}` : t?.utm_source || t?.referrer;
  return [
    ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    '', 'What they told us', r.requirement, ...(r.assessment ? ['', r.assessment] : []),
    '', `Sent from: ${r.page || '/'}`, ...(from ? [`Came from: ${from}`] : []), `Reference: ${r.id}`,
  ].join('\n');
}

/** Emails the inquiry over SMTP. null = not configured, so leaving SMTP_PASS empty switches it off. */
async function sendEmail(r) {
  const user = env('SMTP_USER'); const host = env('SMTP_HOST') || 'smtp.gmail.com'; const port = Number(env('SMTP_PORT') || 465);
  const pass = host === 'smtp.gmail.com' ? env('SMTP_PASS').replace(/\s/g, '') : env('SMTP_PASS'); // Google shows app passwords with spaces
  if (!user || !pass) return null;
  try {
    const { default: nodemailer } = await import('nodemailer');
    const mail = nodemailer.createTransport({
      host, port, secure: port === 465, auth: { user, pass },
      requireTLS: port !== 465 && !['127.0.0.1', 'localhost'].includes(host), // never send the password in the clear
      connectionTimeout: 4000, greetingTimeout: 4000, socketTimeout: 6000,    // inside the function's 10 s limit
    });
    await mail.sendMail({
      from: { name: 'Planorah website', address: user }, to: env('INQUIRY_TO') || user,
      replyTo: r.email ? { name: r.name, address: r.email } : undefined,
      subject: `Quote request: ${r.service}, from ${r.name}${r.business ? ` (${r.business})` : ''}`.replace(/\s+/g, ' '),
      text: emailText(r),
    });
    return true;
  } catch (e) { console.error('[inquiry] email failed:', e?.code || '', e?.message); return false; }
}

const json = (status, body) => ({ status, body });

/**
 * @param {{ raw: string, ip?: string, userAgent?: string, origin?: string }} req
 * @returns {Promise<{ status: number, body: Record<string, unknown> }>}
 */
export async function handleInquiry({ raw, ip = '', userAgent = '', origin = '' }) {
  const allowed = env('ALLOWED_ORIGINS').split(',').map((s) => s.trim()).filter(Boolean);
  if (allowed.length && origin && !allowed.includes(origin)) return json(403, { ok: false, error: 'forbidden' });
  if (!raw || raw.length > 20000) return json(413, { ok: false, error: 'too_large' });

  let data;
  try { data = JSON.parse(raw); } catch { return json(400, { ok: false, error: 'invalid_json' }); }

  const parsed = inquirySchema.safeParse(data);
  if (!parsed.success) {
    const fields = {};
    for (const i of parsed.error.issues) { const k = String(i.path[0] ?? 'form'); if (!fields[k]) fields[k] = i.message; }
    return json(422, { ok: false, error: 'validation', fields });
  }
  const v = parsed.data;
  if (v.company_website) return json(400, { ok: false, error: 'rejected' });
  if (v.elapsed_ms > 0 && v.elapsed_ms < 2500) return json(400, { ok: false, error: 'too_fast' });

  const ipHash = hashIp(ip);
  if (rateLimited(ipHash)) return json(429, { ok: false, error: 'rate_limited' });

  const id = randomUUID();
  const isEmail = EMAIL_RE.test(v.contact);
  const record = {
    id, created_at: new Date().toISOString(), name: v.name, business: v.business,
    email: isEmail ? v.contact : null, phone: isEmail ? null : v.contact,
    service: v.service, requirement: v.requirement, budget: v.budget || null, timeline: v.timeline || null,
    page: v.page || null, assessment: v.assessment || null, attribution: v.attribution ?? null,
    ip_hash: ipHash, user_agent: userAgent.slice(0, 300),
  };

  let stored = false;
  const pg = await db().catch(() => null);
  if (pg) {
    try {
      const recent = await pg.query("select count(*)::int as n from inquiries where ip_hash = $1 and created_at > now() - interval '10 minutes'", [ipHash]);
      if (recent.rows[0].n >= RATE.max) return json(429, { ok: false, error: 'rate_limited' });
      await pg.query(
        `insert into inquiries (id, name, business, email, phone, service, requirement, budget, timeline, page, assessment, attribution, ip_hash, user_agent)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
        [id, record.name, record.business, record.email, record.phone, record.service, record.requirement, record.budget, record.timeline,
          record.page, record.assessment, record.attribution ? JSON.stringify(record.attribution) : null, ipHash, record.user_agent],
      );
      stored = true;
    } catch (e) { console.error('[inquiry] database write failed:', e?.message); }
  }

  const { ip_hash: _h, user_agent: _u, ...forWebhook } = record;
  const [delivered, emailed] = await Promise.all([deliver({ type: 'inquiry', ...forWebhook }), sendEmail(record)]);

  if (!pg && delivered === null && emailed === null) {
    // Nothing configured. Development mode keeps a local file so the form can be tested end to end;
    // in production we refuse, so the visitor is never told an inquiry was received when it was not.
    if (env('INQUIRY_DEV_STORE') === '1' || process.env.NODE_ENV !== 'production') {
      const dir = join(dirname(fileURLToPath(import.meta.url)), '..', '.data');
      await mkdir(dir, { recursive: true });
      await appendFile(join(dir, 'inquiries.ndjson'), JSON.stringify(record) + '\n');
      return json(201, { ok: true, id, mode: 'development' });
    }
    console.error('[inquiry] no SMTP_USER/SMTP_PASS, DATABASE_URL or INQUIRY_WEBHOOK_URL configured');
    return json(503, { ok: false, error: 'not_configured' });
  }

  if (stored || delivered || emailed) return json(201, { ok: true, id, stored, delivered: !!delivered, emailed: !!emailed });
  return json(502, { ok: false, error: 'delivery_failed' });
}
