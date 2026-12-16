// Self-hosted server: serves the static export in out/ and handles POST /api/inquiry.
//   npm run build:main && npm run serve        (PORT defaults to 3200)
// Put it behind a reverse proxy (nginx, Caddy) that terminates TLS and sets X-Forwarded-For.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, gzipSync, constants as Z } from 'node:zlib';
import { handleInquiry } from './inquiry-core.mjs';

const ROOT = fileURLToPath(new URL('../out/', import.meta.url));
const PORT = Number(process.env.PORT || 3200);
const TRUST_PROXY = process.env.TRUST_PROXY === '1';
const DEV_CORS = process.env.DEV_CORS_ORIGIN || ''; // e.g. http://localhost:3123 while running `next dev`
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.mp4': 'video/mp4', '.webm': 'video/webm',
};
const SECURITY = {
  'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
};

const COMPRESSIBLE = new Set(['.html', '.js', '.css', '.json', '.svg', '.txt', '.xml', '.webmanifest']);
const zcache = new Map();

async function file(path) {
  try { const s = await stat(path); return s.isFile() ? path : null; } catch { return null; }
}

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/api/inquiry') {
    if (DEV_CORS) { res.setHeader('Access-Control-Allow-Origin', DEV_CORS); res.setHeader('Access-Control-Allow-Headers', 'content-type'); }
    if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
    if (req.method !== 'POST') { res.writeHead(405, { Allow: 'POST' }); return res.end(); }
    let raw = '';
    for await (const chunk of req) { raw += chunk; if (raw.length > 20000) break; }
    const ip = (TRUST_PROXY && String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()) || req.socket.remoteAddress || '';
    const { status, body } = await handleInquiry({ raw, ip, userAgent: String(req.headers['user-agent'] || ''), origin: String(req.headers.origin || '') });
    res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...SECURITY });
    return res.end(JSON.stringify(body));
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  const clean = normalize(decodeURIComponent(url.pathname)).replace(/^([/\\])+/, '');
  if (clean.includes('..')) { res.writeHead(400); return res.end(); }
  let path = (await file(join(ROOT, clean))) || (await file(join(ROOT, clean, 'index.html'))) || (await file(join(ROOT, clean + '.html')));
  let status = 200;
  if (!path) { path = join(ROOT, '404.html'); status = 404; }
  const ext = extname(path);
  const cache = /\/_next\/static\//.test(path.replaceAll('\\', '/')) ? 'public, max-age=31536000, immutable' : ext === '.html' ? 'public, max-age=0, must-revalidate' : 'public, max-age=604800';
  const headers = { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': cache, Vary: 'Accept-Encoding', ...SECURITY };
  let body;
  try { body = await readFile(path); } catch { res.writeHead(503, { 'Retry-After': '5' }); return res.end('The site is being rebuilt. Reload in a moment.'); }
  // Byte ranges: Safari on iPhone will not play a video without them.
  const range = ext === '.mp4' && /^bytes=(\d*)-(\d*)$/.exec(String(req.headers.range || ''));
  if (ext === '.mp4') headers['Accept-Ranges'] = 'bytes';
  if (range && (range[1] || range[2])) {
    const size = body.length;
    const from = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    const to = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (from > to || from >= size) { res.writeHead(416, { 'Content-Range': `bytes */${size}` }); return res.end(); }
    headers['Content-Range'] = `bytes ${from}-${to}/${size}`;
    body = body.subarray(from, to + 1); status = 206;
  }
  // Compress text responses (a CDN such as Vercel does this itself). Compressed copies are cached in memory.
  if (COMPRESSIBLE.has(ext)) {
    const enc = String(req.headers['accept-encoding'] || '');
    const kind = /\bbr\b/.test(enc) ? 'br' : /\bgzip\b/.test(enc) ? 'gzip' : '';
    if (kind) {
      const st = await stat(path);
      const key = `${kind}:${path}:${st.mtimeMs}:${st.size}`; // a rebuild never serves a stale copy
      let z = zcache.get(key);
      if (!z) { z = kind === 'br' ? brotliCompressSync(body, { params: { [Z.BROTLI_PARAM_QUALITY]: 9 } }) : gzipSync(body, { level: 8 }); if (zcache.size > 800) zcache.clear(); zcache.set(key, z); }
      body = z; headers['Content-Encoding'] = kind;
    }
  }
  headers['Content-Length'] = body.length;
  res.writeHead(status, headers);
  if (req.method === 'HEAD') return res.end();
  res.end(body);
}).listen(PORT, () => console.log(`Planorah on http://localhost:${PORT}`));
