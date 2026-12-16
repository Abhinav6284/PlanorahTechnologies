// Image pipeline: one master PNG/JPG in, AVIF + WebP at fixed widths out.
//
//   npm run assets:hero                      the Higgsfield stills, phone crop, OG image and video
//   node scripts/optimize-media.mjs <in> <outDir> <name> <w1,w2,...>
//
// Uses sharp (installed with Next.js). Budgets: the largest hero AVIF should stay under 180 KB,
// every other picture under 120 KB; the script prints each size and warns past the budget.
import { copyFile } from 'node:fs/promises';
import sharp from 'sharp';
import { mkdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const WEB = join(dirname(fileURLToPath(import.meta.url)), '..');

async function make(input, outDir, name, widths, budgetKB = 180) {
  mkdirSync(outDir, { recursive: true });
  for (const w of widths) {
    const base = sharp(input).resize({ width: w, withoutEnlargement: true });
    for (const [ext, fn] of [['avif', (s) => s.avif({ quality: 52, effort: 6 })], ['webp', (s) => s.webp({ quality: 78, effort: 6 })]]) {
      const file = join(outDir, `${name}-${w}.${ext}`);
      await fn(base.clone()).toFile(file);
      const kb = Math.round(statSync(file).size / 1024);
      console.log(`${kb > budgetKB ? 'OVER BUDGET ' : ''}${file.replace(WEB, '')}  ${kb} KB`);
    }
  }
}

const [, , input, outDir, name, widths] = process.argv;
if (input === '--hero' || !input) {
  // Higgsfield stills (HIGGSFIELD_ASSETS.md), downloaded to scripts/studio/higgsfield/ (gitignored originals).
  const r = join(WEB, 'scripts/studio/higgsfield');
  const out = join(WEB, 'public/assets/cine');
  for (const n of ['engine', 'studio', 'dashboard', 'phone', 'gears', 'city']) await make(join(r, n + '.png'), out, n, [2400, 1600, 1200, 800]);
  // Portrait crop of the engine for phones: the rings sit right of centre in the 16:9 frame.
  const src = sharp(join(r, 'engine.png'));
  const { width: w, height: h } = await src.metadata();
  const cw = Math.round(h * 9 / 16);
  const left = Math.min(w - cw, Math.max(0, Math.round(w * 0.6 - cw / 2)));
  const portrait = await sharp(join(r, 'engine.png')).extract({ left, top: 0, width: cw, height: h }).png().toBuffer();
  await make(portrait, out, 'engine-portrait', [840, 560], 120); // source is ~855 px wide: no upscaling
  await sharp(join(r, 'engine.png')).resize(1200, 630, { fit: 'cover', position: 'right' }).jpeg({ quality: 82, mozjpeg: true }).toFile(join(WEB, 'public/assets/og-engine.jpg'));
  await copyFile(join(r, 'engine-loop.mp4'), join(out, 'engine-loop.mp4'));
  console.log('/public/assets/og-engine.jpg, /public/assets/cine/engine-loop.mp4');
} else {
  await make(input, outDir, name, widths.split(',').map(Number), 120);
}
