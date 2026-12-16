// Vercel serverless function: POST /api/inquiry
// The static site is built into fable/out; this function runs beside it.
// All logic lives in fable/server/inquiry-core.mjs so the self-hosted server uses the same code.
import { handleInquiry } from '../fable/server/inquiry-core.mjs';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }
  const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body ?? null);
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const { status, body } = await handleInquiry({
    raw, ip: fwd || req.socket?.remoteAddress || '', userAgent: String(req.headers['user-agent'] || ''), origin: String(req.headers.origin || ''),
  });
  return res.status(status).json(body);
}
