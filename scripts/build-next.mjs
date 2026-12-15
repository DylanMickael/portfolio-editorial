// Build: the templates write the static files (assets, sitemap, robots, headers, scripts) into .legacy,
// they become Next's public/ folder, Next exports the pages into dist/, then the 404 page is copied in.
import { execSync } from 'node:child_process';
import { rm, cp, readdir, mkdir } from 'node:fs/promises';
const run = (c, env = {}) => execSync(c, { stdio: 'inherit', env: { ...process.env, ...env } });
await rm('.legacy', { recursive: true, force: true });
run('node scripts/build-site.mjs', { OUT: '.legacy' });
await rm('public', { recursive: true, force: true });
await mkdir('public');
for (const f of await readdir('.legacy', { withFileTypes: true })) {
  if (f.isDirectory() && !['assets', 'brand', 'vendor'].includes(f.name)) continue; // page folders come from Next
  if (f.name === 'index.html') continue;
  await cp(`.legacy/${f.name}`, `public/${f.name}`, { recursive: true });
}
await rm('dist', { recursive: true, force: true });
run('npx next build', { NEXT_DIST: 'dist' });
await cp('.legacy/404.html', 'dist/404.html');
console.log('next export ready in dist/');
