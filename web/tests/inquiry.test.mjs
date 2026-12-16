// Inquiry handler: validation, spam controls, rate limiting and the "success only when stored or delivered" rule.
// Run with: npm test
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createHmac } from 'node:crypto';
import { handleInquiry } from '../server/inquiry-core.mjs';

const valid = (over = {}) => JSON.stringify({
  name: 'Test Person', contact: '+91 98765 43210', service: 'Website development',
  requirement: 'We need a new website with a quote form.', elapsed_ms: 8000, ...over,
});
let n = 0;
const ip = () => `10.0.0.${++n}`; // a fresh address per call keeps the rate limiter out of unrelated tests

const ENV_KEYS = ['DATABASE_URL', 'INQUIRY_WEBHOOK_URL', 'INQUIRY_WEBHOOK_SECRET', 'INQUIRY_DEV_STORE', 'ALLOWED_ORIGINS', 'NODE_ENV'];
const saved = {};
before(() => { for (const k of ENV_KEYS) { saved[k] = process.env[k]; delete process.env[k]; } process.env.NODE_ENV = 'production'; });
after(() => { for (const k of ENV_KEYS) { if (saved[k] === undefined) delete process.env[k]; else process.env[k] = saved[k]; } });

test('rejects invalid JSON with 400', async () => {
  const r = await handleInquiry({ raw: '{nope', ip: ip() });
  assert.equal(r.status, 400); assert.equal(r.body.error, 'invalid_json');
});

test('rejects oversized bodies with 413', async () => {
  const r = await handleInquiry({ raw: 'x'.repeat(20001), ip: ip() });
  assert.equal(r.status, 413);
});

test('returns 422 with per-field messages', async () => {
  const r = await handleInquiry({ raw: valid({ name: 'A', contact: 'abc', requirement: 'short', service: 'Bogus' }), ip: ip() });
  assert.equal(r.status, 422);
  assert.deepEqual(Object.keys(r.body.fields).sort(), ['contact', 'name', 'requirement', 'service']);
});

test('accepts an email address as contact', async () => {
  process.env.INQUIRY_DEV_STORE = '1';
  const r = await handleInquiry({ raw: valid({ contact: 'someone@example.com' }), ip: ip() });
  delete process.env.INQUIRY_DEV_STORE;
  assert.equal(r.status, 201);
});

test('honeypot filled is rejected', async () => {
  const r = await handleInquiry({ raw: valid({ company_website: 'http://spam' }), ip: ip() });
  assert.equal(r.status, 400); assert.equal(r.body.error, 'rejected');
});

test('submissions faster than 2.5s are rejected', async () => {
  const r = await handleInquiry({ raw: valid({ elapsed_ms: 900 }), ip: ip() });
  assert.equal(r.status, 400); assert.equal(r.body.error, 'too_fast');
});

test('production with no storage and no webhook refuses with 503, never a false success', async () => {
  const r = await handleInquiry({ raw: valid(), ip: ip() });
  assert.equal(r.status, 503); assert.equal(r.body.ok, false); assert.equal(r.body.error, 'not_configured');
});

test('origin not in ALLOWED_ORIGINS gets 403', async () => {
  process.env.ALLOWED_ORIGINS = 'https://planorahtechnologies.com';
  const r = await handleInquiry({ raw: valid(), ip: ip(), origin: 'https://evil.example' });
  delete process.env.ALLOWED_ORIGINS;
  assert.equal(r.status, 403);
});

test('sixth submission from one address in 10 minutes gets 429', async () => {
  process.env.INQUIRY_DEV_STORE = '1';
  const addr = '10.9.9.9'; const statuses = [];
  for (let i = 0; i < 6; i++) statuses.push((await handleInquiry({ raw: valid(), ip: addr })).status);
  delete process.env.INQUIRY_DEV_STORE;
  assert.deepEqual(statuses, [201, 201, 201, 201, 201, 429]);
});

test('webhook delivery: 201 only when the webhook answers 2xx, body signed with HMAC-SHA256', async () => {
  let got; let reply = 200;
  const srv = createServer((req, res) => {
    let b = ''; req.on('data', (c) => (b += c));
    req.on('end', () => { got = { body: b, sig: req.headers['x-planorah-signature'] }; res.statusCode = reply; res.end(); });
  });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  process.env.INQUIRY_WEBHOOK_URL = `http://127.0.0.1:${srv.address().port}/hook`;
  process.env.INQUIRY_WEBHOOK_SECRET = 'test-secret';
  try {
    const ok = await handleInquiry({ raw: valid(), ip: ip() });
    assert.equal(ok.status, 201); assert.equal(ok.body.delivered, true);
    assert.equal(got.sig, 'sha256=' + createHmac('sha256', 'test-secret').update(got.body).digest('hex'));
    const payload = JSON.parse(got.body);
    assert.equal(payload.phone, '+91 98765 43210');
    assert.ok(!('ip_hash' in payload) && !('user_agent' in payload), 'webhook must not receive ip hash or user agent');

    reply = 500;
    const bad = await handleInquiry({ raw: valid(), ip: ip() });
    assert.equal(bad.status, 502); assert.equal(bad.body.ok, false);
  } finally {
    delete process.env.INQUIRY_WEBHOOK_URL; delete process.env.INQUIRY_WEBHOOK_SECRET;
    await new Promise((r) => srv.close(r));
  }
});
