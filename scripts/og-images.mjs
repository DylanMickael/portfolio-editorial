// One 1200×630 share image per shop product, rendered with the site fonts. Run after a build: node scripts/og-images.mjs
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import fr from '../site/content/fr.mjs';
import cat from '../site/content/catalogue.fr.mjs';
import { GUIDES, FORMATIONS, TEMPLATES } from '../site/content/data.mjs';
const root = new URL('../', import.meta.url).pathname;
const data = (f, type) => `data:${type};base64,${readFileSync(root + f).toString('base64')}`;
const sh = fr.shop, fo = fr.formations;
const items = [
  ...GUIDES.map(g => ({ slug: g.slug, kicker: `Guide PDF · ${g.pages} pages`, title: sh.guides[g.slug].name, img: g.cover, glow: g.glow })),
  ...FORMATIONS.map(f => ({ slug: f.slug, kicker: `Formation · ${f.hours} h`, title: fo.items[f.slug].name, img: `/assets/cover-${f.slug}.webp`, glow: f.glow })),
  ...TEMPLATES.map(x => ({ slug: x.slug, kicker: 'Automatisation n8n', title: cat.find(c => c.slug === x.slug).short, glow: x.glow })),
];
const css = `@font-face{font-family:B;src:url(${data('assets/bricolage.woff2', 'font/woff2')})}@font-face{font-family:M;src:url(${data('assets/geist-mono.woff2', 'font/woff2')})}
body{margin:0;width:1200px;height:630px;background:#1d130e;color:#f6eee8;font-family:B;overflow:hidden;position:relative}
.g{position:absolute;width:760px;height:520px;right:-160px;top:-60px;border-radius:50%;filter:blur(110px);opacity:.38}
.d{position:absolute;inset:0;background-image:radial-gradient(rgba(255,180,140,.14) 1.2px,transparent 1.5px);background-size:22px 22px;-webkit-mask-image:radial-gradient(ellipse 60% 70% at 70% 30%,#000,transparent 75%)}
.t{position:absolute;left:72px;top:72px;bottom:72px;width:600px;display:flex;flex-direction:column;justify-content:space-between}
.k{font:500 18px M;letter-spacing:.1em;text-transform:uppercase;color:#ffb48c}
h1{font-weight:560;font-size:64px;line-height:1.02;letter-spacing:-.035em;margin:0}
.b{font:500 18px M;letter-spacing:.06em;color:rgba(246,238,232,.62)}.b i{display:inline-block;width:14px;height:14px;border-radius:4px;background:#f2541b;margin-right:12px;vertical-align:-1px}
img{position:absolute;right:96px;top:70px;width:330px;border-radius:6px;transform:rotate(4deg);box-shadow:0 40px 80px -20px rgba(0,0,0,.7)}`;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
for (const it of items) {
  await p.setContent(`<style>${css}</style><div class="g" style="background:${it.glow}"></div><div class="d"></div>${it.img ? `<img src="${data(it.img.slice(1), 'image/webp')}">` : ''}<div class="t" style="${it.img ? '' : 'width:1000px'}"><div class="k">${it.kicker}</div><h1>${it.title}</h1><div class="b"><i></i>dylanrakotonarivo.com · Boutique</div></div>`, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `${root}assets/og-${it.slug}.jpg`, type: 'jpeg', quality: 82 });
}
await b.close(); console.log('og images:', items.length);
