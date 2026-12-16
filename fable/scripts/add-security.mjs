// Builds the Planorah Security site (../security) and copies its static export into
// out/security/, so https://www.planorahtechnologies.com/security/ ships with the main site.
// Runs after `next build` (see "build" in package.json).
import { execSync } from 'node:child_process';
import { cpSync, existsSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const web = join(dirname(fileURLToPath(import.meta.url)), '..');
const security = join(web, '..', 'security');
const target = join(web, 'out', 'security');

if (!existsSync(join(web, 'out'))) {
  console.error('add-security: web/out does not exist. Run `next build` first.');
  process.exit(1);
}

const run = (cmd) => execSync(cmd, { cwd: security, stdio: 'inherit' });

if (!existsSync(join(security, 'node_modules'))) run('npm ci');
run('npm run build');

rmSync(target, { recursive: true, force: true });
cpSync(join(security, 'out'), target, { recursive: true });
console.log('add-security: copied the security site into out/security/');
