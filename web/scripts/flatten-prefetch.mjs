// Next 16.4's static export writes segment-prefetch files as nested folders
//   about/__next.about/__PAGE__.txt
// but the client router requests them as one dotted file name
//   about/__next.about.__PAGE__.txt
// so every link prefetch 404s on a plain static host. This writes a dotted copy beside each
// nested file. It only adds files; nothing existing is changed. Safe to delete once Next fixes it.
import { copyFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'out');
let added = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name === '_next') continue; // build assets, not routes
    if (name.startsWith('__next.')) flatten(dir, p);
    else walk(p);
  }
}

// Copy every file under `segDir` (a __next.* folder) to `routeDir`, joining its path with dots.
function flatten(routeDir, segDir) {
  const stack = [segDir];
  while (stack.length) {
    const d = stack.pop();
    for (const name of readdirSync(d)) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) stack.push(p);
      else {
        const dotted = relative(routeDir, p).split(sep).join('.');
        copyFileSync(p, join(routeDir, dotted));
        added++;
      }
    }
  }
}

walk(out);
console.log(`flatten-prefetch: wrote ${added} prefetch file(s)`);
