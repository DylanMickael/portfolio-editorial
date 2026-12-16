// Build: copy the image folder into public/, export the Next.js site to dist/,
// turn the two "introuvable" pages into 404.html, and ship only the assets the pages use.
import { execSync } from 'node:child_process';
import { cp, readdir, readFile, rename, rm } from 'node:fs/promises';
import { join } from 'node:path';

await rm('public/assets', { recursive: true, force: true });
await cp('assets', 'public/assets', { recursive: true });
await rm('dist', { recursive: true, force: true });
execSync('npx next build', { stdio: 'inherit', env: { ...process.env, NEXT_DIST: 'dist' } });

for (const base of ['dist', 'dist/en']) {
  await rename(`${base}/introuvable/index.html`, `${base}/404.html`);
  await rm(`${base}/introuvable`, { recursive: true, force: true });
}
for (const extra of ['dist/introuvable.txt', 'dist/404', 'dist/_not-found', 'dist/_not-found.txt']) await rm(extra, { recursive: true, force: true });

// Unused assets: keep what a built file references, plus icons and fonts.
const text = [];
async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (p !== 'dist/assets') await walk(p); }
    else if (/\.(html|css|js|txt|xml|webmanifest)$/.test(e.name)) text.push(await readFile(p, 'utf8'));
  }
}
await walk('dist');
const used = text.join('\n');
const keep = /^(og.*\.jpg|icon-.*\.png)$/;
for (const f of await readdir('dist/assets')) if (!keep.test(f) && !used.includes(`/assets/${f}`)) await rm(`dist/assets/${f}`);
console.log('static site ready in dist/');
