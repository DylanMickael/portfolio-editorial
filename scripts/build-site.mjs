// Static build: site/ sources -> dist/ (fr at /, en at /en/, mg at /mg/).
import { mkdir, rm, writeFile, readFile, cp, access } from 'node:fs/promises';
import { dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { buildPages } from '../site/pages.mjs';
import { SITE, LOCALES } from '../site/content/data.mjs';

const out = process.env.OUT || 'dist';
// Versioned URLs for the shared CSS and JS, so a browser never pairs new HTML with a cached old file.
const ver = {};
for (const f of ['styles.css', 'app.js', 'chat.js', 'forms.js']) ver[f] = createHash('sha256').update(await readFile(`site/${f}`)).digest('hex').slice(0, 10);
const stamp = html => html.replace(/(href|src)="\/(styles\.css|app\.js|chat\.js|forms\.js)"/g, (m, a, f) => `${a}="/${f}?v=${ver[f]}"`);
await rm(out, { recursive: true, force: true });
const exists = p => access(p).then(() => true, () => false);
const load = async l => {
  const t = (await import(`../site/content/${(await exists(`site/content/${l}.mjs`)) ? l : 'fr'}.mjs`)).default;
  const cat = (await import(`../site/content/catalogue.${(await exists(`site/content/catalogue.${l}.mjs`)) ? l : 'fr'}.mjs`)).default;
  return { t, cat };
};

const used = new Set();
const all = {};
for (const l of LOCALES) {
  const { t, cat } = await load(l);
  const pages = buildPages(l, t, cat);
  all[l] = pages.map(p => p.path);
  for (const p of pages) {
    const base = l === 'fr' ? '' : `/${l}`;
    const file = p.path.endsWith('.html') ? `${out}${base}${p.path}` : `${out}${base}${p.path}index.html`;
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, stamp(p.html));
    for (const m of p.html.matchAll(/\/assets\/[\w.-]+/g)) used.add(m[0]);
  }
}

// Static files
for (const f of ['styles.css', 'app.js', 'chat.js', 'forms.js']) await cp(`site/${f}`, `${out}/${f}`);
await cp('site/brand', `${out}/brand`, { recursive: true });
await cp('favicon.svg', `${out}/favicon.svg`);
await mkdir(`${out}/assets`, { recursive: true });
for (const a of [...used, '/assets/og.jpg', '/assets/icon-192.png', '/assets/icon-512.png', '/assets/icon-180.png', '/assets/bricolage.woff2', '/assets/geist.woff2', '/assets/geist-mono.woff2']) await cp(a.slice(1), `${out}${a}`);
await mkdir(`${out}/vendor`, { recursive: true });
await cp('site/vendor', `${out}/vendor`, { recursive: true }); // same builds as the Lemuria landing

// SEO and hosting files
const day = new Date().toISOString().slice(0, 10);
const href = (l, p) => SITE + (l === 'fr' ? '' : `${l}/`) + p.replace(/^\//, '');
const indexable = all.fr.filter(p => !p.endsWith('.html') && p !== '/commande/');
await writeFile(`${out}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${LOCALES.flatMap(l => indexable.map(p => `<url><loc>${href(l, p)}</loc><lastmod>${day}</lastmod>${LOCALES.map(x => `<xhtml:link rel="alternate" hreflang="${x}" href="${href(x, p)}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${href('fr', p)}"/></url>`)).join('\n')}\n</urlset>\n`);
await writeFile(`${out}/robots.txt`, `User-agent: *\nAllow: /\n${LOCALES.map(l => `Disallow: ${l === 'fr' ? '' : `/${l}`}/commande/`).join('\n')}\nSitemap: ${SITE}sitemap.xml\n`);
await writeFile(`${out}/site.webmanifest`, JSON.stringify({ name: 'Dylan Rakotonarivo', short_name: 'Dylan R.', lang: 'fr', start_url: '/', display: 'browser', background_color: '#f8f7f5', theme_color: '#f8f7f5', icons: [192, 512].map(n => ({ src: `/assets/icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })) }));
await writeFile(`${out}/_headers`, `/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://ubocmvvgozuzmigwjoga.supabase.co; frame-ancestors 'none'; base-uri 'self'; form-action 'self'
/assets/*
  Cache-Control: public, max-age=604800, stale-while-revalidate=2592000
/vendor/*
  Cache-Control: public, max-age=604800
/_next/static/*
  Cache-Control: public, max-age=31536000, immutable
`);
// Old addresses keep working.
const old = [['/formations', '/boutique/#formations'], ['/formations/', '/boutique/#formations'], ['/formation/', '/boutique/#formations'], ['/automatisations/', '/boutique/#automatisations'], ['/guides/', '/boutique/#guides'], ['/confirmation/', '/commande/'], ['/cookies/', '/confidentialite/#cookies']];
const moved = ['site-claude', 'agents-ia', 'pitch-presentation'].map(s => [`/formations/${s}/`, `/boutique/${s}/`])
  .concat(['relance-factures', 'prospects-crm', 'rendez-vous-rappels', 'onboarding-client', 'devis-pdf', 'publication-reseaux', 'support-email-ia', 'avis-google'].map(s => [`/automatisations/${s}/`, `/boutique/${s}/`]))
  .concat([['/guides/nom-de-domaine-gratuit/', '/boutique/nom-de-domaine-gratuit/']]);
// Malagasy is unpublished for now: its addresses lead to the French page (temporary, 302).
await writeFile(`${out}/_redirects`, [...moved, ...old].map(([a, b]) => `${a} ${b} 301`).join('\n') + '\n/mg /' + ' 302\n/mg/* /:splat 302\n');
console.log(`built ${LOCALES.map(l => `${l}:${all[l].length}`).join(' ')} pages, ${used.size} assets`);
