// Resolves the "@/..." path alias and extensionless .ts imports so node:test can load lib/ TypeScript directly.
import { pathToFileURL } from 'node:url';
import { existsSync } from 'node:fs';
import { resolve as resolvePath, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolvePath(dirname(fileURLToPath(import.meta.url)), '..');
export async function resolve(spec, ctx, next) {
  let target = null;
  if (spec.startsWith('@/')) target = resolvePath(root, spec.slice(2));
  else if ((spec.startsWith('./') || spec.startsWith('../')) && ctx.parentURL?.endsWith('.ts')) target = resolvePath(dirname(fileURLToPath(ctx.parentURL)), spec);
  if (target) for (const ext of ['', '.ts', '.tsx', '/index.ts']) if (existsSync(target + ext) && !(ext === '' && !/\.\w+$/.test(target))) return next(pathToFileURL(target + ext).href, ctx);
  return next(spec, ctx);
}
