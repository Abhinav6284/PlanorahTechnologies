import type { NextConfig } from 'next';

// A static export: `npm run build` writes the whole site to out/, which deploys to any host
// (Netlify, Vercel, Cloudflare Pages, cPanel) the same way the plain-HTML version did.
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default config;
