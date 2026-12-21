// Share image of the site itself (home and every page without its own), FR and EN, 1200×630, in the site's branding.
// Run: node scripts/og-home.mjs  → assets/og-site.jpg, og-site-en.jpg
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
const root = new URL('../', import.meta.url).pathname;
const data = (f, type) => `data:${type};base64,${readFileSync(root + f).toString('base64')}`;
const L = {
  fr: { file: 'og-site.jpg', h: 'Soyez trouvé.<br>Soyez choisi.<br><span>Gagnez du temps.</span>', roles: 'Ingénieur logiciel · Formateur · Orateur' },
  en: { file: 'og-site-en.jpg', h: 'Get found.<br>Get chosen.<br><span>Get time back.</span>', roles: 'Software engineer · Trainer · Speaker' },
};
const css = `@font-face{font-family:B;src:url(${data('assets/bricolage.woff2', 'font/woff2')})}@font-face{font-family:M;src:url(${data('assets/geist-mono.woff2', 'font/woff2')})}
body{margin:0;width:1200px;height:630px;background:#1d130e;color:#f6eee8;font-family:B;overflow:hidden;position:relative}
.g{position:absolute;width:720px;height:560px;right:-120px;top:-40px;border-radius:50%;background:#f2541b;filter:blur(120px);opacity:.32}
.d{position:absolute;inset:0;background-image:radial-gradient(rgba(255,180,140,.13) 1.2px,transparent 1.5px);background-size:22px 22px;-webkit-mask-image:radial-gradient(ellipse 55% 70% at 75% 35%,#000,transparent 75%)}
.p{position:absolute;right:10px;bottom:-10px;width:520px;height:640px;background:url(${data('assets/hero-dylan-dark.webp', 'image/webp')}) center top/cover;-webkit-mask-image:radial-gradient(ellipse 62% 72% at 55% 48%,#000 55%,transparent 100%)}
.t{position:absolute;left:72px;top:66px;bottom:66px;width:640px;display:flex;flex-direction:column;justify-content:space-between}
.k{font:500 17px M;letter-spacing:.12em;text-transform:uppercase;color:#ffb48c}
h1{font-weight:560;font-size:76px;line-height:1.0;letter-spacing:-.04em;margin:0}h1 span{color:#f2541b}
.b{display:flex;align-items:center;gap:14px;font:600 24px B;letter-spacing:-.01em}.b img{width:40px;height:40px;border-radius:9px}.b em{font:500 17px M;font-style:normal;color:rgba(246,238,232,.6);margin-left:6px}`;
const icon = data('assets/icon-180.png', 'image/png');
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
for (const l of Object.values(L)) {
  await p.setContent(`<style>${css}</style><div class="g"></div><div class="d"></div><div class="p"></div><div class="t"><div class="k">${l.roles}</div><h1>${l.h}</h1><div class="b"><img src="${icon}">Dylan Rakotonarivo<em>dylanrakotonarivo.com</em></div></div>`, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `${root}assets/${l.file}`, type: 'jpeg', quality: 84 });
}
await b.close(); console.log('og home: fr + en');
