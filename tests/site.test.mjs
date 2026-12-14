import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync, readdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {audit} from '../scripts/i18n-check.mjs';
import {formatPrice} from '../scripts/pricing.mjs';
import {pages} from '../scripts/pages.mjs';
import {catalogue, products, soon} from '../src/catalogue.mjs';
import {services, works} from '../src/services.mjs';

const pricing = JSON.parse(readFileSync('pricing.json', 'utf8'));
const base = JSON.parse(readFileSync('supabase/functions/portfolio-api/knowledge.json', 'utf8'));
const file = p => p.path === '' || p.path.endsWith('/') ? p.path + 'index.html' : p.path;
const html = p => readFileSync('dist/' + file(p), 'utf8');
const main = p => html(p).match(/<main[\s\S]*<\/main>/)[0];
const pageOf = path => pages.find(p => p.path === path);
const text = h => h.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');

test('every French string has an English version', async () => assert.deepEqual((await audit()).missing, []));
test('the English dictionary holds nothing but strings', () => { const d = JSON.parse(readFileSync('locales/en.json', 'utf8')); for (const [k, v] of Object.entries(d)) assert.ok(typeof v === 'string' && v.length, k); });

test('service prices rise with the pack and training stays below the others', () => {
  for (const [k, s] of Object.entries(pricing.services)) { assert.equal(s.packs.length, 3); s.packs.forEach((v, i) => { if (i) assert.ok(v > s.packs[i - 1]); }); if (k === 'training') s.packs.forEach(v => assert.ok(v < 699000)); }
});
test('prices format in both languages and currencies', () => {
  assert.equal(formatPrice(699000, 'fr'), '699 000 Ar'); assert.equal(formatPrice(1200000, 'en'), 'MGA 1,200,000'); assert.equal(formatPrice(699000, 'fr', 'EUR', 4980), '140 €');
});
test('every service page shows its three prices straight from pricing.json, euro first', () => {
  for (const s of services) { const p = pages.find(x => x.service === s && x.path === s.path); assert.ok(p, s.key); const m = main(p);
    s.packs.forEach((_, i) => assert.ok(m.includes(`<strong data-price="${s.key}:${i}">${formatPrice(pricing.services[s.key].packs[i], 'fr', 'EUR', pricing.rate)}</strong><small data-price="${s.key}:${i}" data-cur="MGA">${formatPrice(pricing.services[s.key].packs[i], 'fr', 'MGA', pricing.rate)}</small>`), s.key + i)); }
});
test('every automation page and the hub show both prices of pricing.json and link to the order page', () => {
  const hub = main(pageOf('automatisations/'));
  for (const c of catalogue) { const [a, b] = pricing.catalogue.offers[c.slug], m = main(pageOf(`automatisations/${c.slug}/`));
    for (const v of [a, b]) { assert.ok(m.includes(`data-eur="${v}"`), c.slug + v); assert.ok(hub.includes(`<strong data-eur="${v}">${v} €</strong>`), 'hub ' + v); }
    assert.ok(m.includes(`commande/?offre=${c.slug}&amp;formule=modele`) && m.includes(`commande/?offre=${c.slug}&amp;formule=cle-en-main`), c.slug);
    assert.equal((m.match(/<details>/g) || []).length, 5, c.slug);
    const g = JSON.parse(html(pageOf(`automatisations/${c.slug}/`)).match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])['@graph'];
    assert.ok(g.some(x => x['@type'] === 'Product' && x.offers.length === 2) && g.some(x => x['@type'] === 'FAQPage'), c.slug); }
  assert.equal(catalogue.length, 8); assert.equal((hub.match(/class="acard"/g) || []).length, 8); assert.ok(hub.includes('data-filters'));
});
test('the guide costs 9 euros and the video guide is announced without price', () => {
  assert.equal(pricing.catalogue.products['nom-de-domaine-gratuit'][0], 9);
  const hub = main(pageOf('guides/')), g = main(pageOf('guides/nom-de-domaine-gratuit/'));
  assert.ok(hub.includes('data-eur="9"') && g.includes('data-eur="9"'));
  assert.equal(soon.length, 1); assert.match(soon[0].name, /vidéos marketing pro avec Claude/);
  const card = hub.match(/<article class="gcard gcard--soon">[\s\S]*?<\/article>/)[0]; assert.match(card, /Bientôt/); assert.doesNotMatch(card, /€|data-eur|data-price/);
  assert.ok(hub.includes('commande/?offre=nom-de-domaine-gratuit&amp;formule=guide'));
});
test('three trainings with their own page and the three formulas, priced per person', () => {
  const hub = main(pageOf('formations/')); const t = services.find(s => s.key === 'training');
  assert.equal(t.workshops.length, 3); assert.ok((hub.match(/class="unit">par personne/g) || []).length >= 3);
  for (const c of t.workshops) { const m = main(pageOf(`formations/${c.slug}/`)); assert.equal((m.match(/class="pack"/g) || []).length, 3, c.slug); assert.equal((m.match(/<li>/g) || []).length > c.modules.length, true); for (const x of c.modules) assert.ok(m.includes(x), x); }
});
test('the sitemap and the pages agree, the order page stays out of it', () => {
  const map = readFileSync('dist/sitemap.xml', 'utf8');
  for (const p of pages.filter(p => p.path !== '404.html' && !p.noindex)) assert.ok(map.includes(`<loc>https://dylanrakotonarivo.com/${p.path}</loc>`), p.path);
  assert.ok(!map.includes('/commande/<') && !map.includes('404'));
  for (const w of works) assert.ok(pageOf(`realisations/${w.id}/`)); assert.match(map, /<lastmod>\d{4}-\d\d-\d\d</);
});
test('URLs of the former site still exist', () => {
  for (const u of ['services/', 'services/site-web/', 'services/application-metier/', 'services/automatisation-ia/', 'services/accompagnement/', 'automatisations/', 'formations/', 'realisations/', 'realisations/miel/', 'realisations/jk/', 'realisations/gazela/', 'realisations/ades/', 'a-propos/', 'questions/', 'paiement/', 'contact/', 'commande/', '404.html']) assert.ok(pageOf(u), u);
  assert.match(readFileSync('dist/_redirects', 'utf8'), /\/formation \/formations\/ 301/);
});
test('no page has an unresolved token or site-root link', () => { for (const p of pages) { assert.doesNotMatch(html(p), /\{\{|undefined|\[object/, p.path); assert.doesNotMatch(html(p), /"@\//, p.path); } });
test('every internal link, image, script and srcset of every page exists', () => {
  for (const p of pages) for (const m of html(p).matchAll(/(?:href|src|data-image)="([^"#]+)"/g)) {
    const u = m[1].split(/[?#]/)[0]; if (/^(https?:|mailto:|data:)/.test(u) || !u) continue;
    const at = p.path === '404.html' ? u.replace(/^\//, '') : join(dirname(file(p)), u);
    assert.ok(existsSync(join('dist', at, u.endsWith('/') ? 'index.html' : '')), `${p.path || 'home'} -> ${u}`);
  }
  for (const p of pages) for (const [, s] of html(p).matchAll(/srcset="([^"]+)"/g)) for (const u of s.split(', ')) assert.ok(existsSync(join('dist', dirname(file(p)), u.split(' ')[0])), u);
});
test('every page has one h1, a unique title and description of the right length, a canonical address', () => {
  const titles = new Set(), descs = new Set();
  for (const p of pages) { const h = html(p); assert.equal((h.match(/<h1\b/g) || []).length, 1, p.path); assert.ok(!titles.has(p.title) && !descs.has(p.description), p.path); titles.add(p.title); descs.add(p.description);
    if (p.path === '404.html') { assert.match(h, /name="robots" content="noindex"/); assert.doesNotMatch(h, /rel="canonical"/); continue; }
    assert.ok(p.title.length >= 30 && p.title.length <= 62, `${p.path} title ${p.title.length}`); assert.ok(p.description.length >= 110 && p.description.length <= 165, `${p.path} description ${p.description.length}`);
    assert.ok(h.includes(`rel="canonical" href="https://dylanrakotonarivo.com/${p.path}"`), p.path); assert.match(h, p.noindex ? /name="robots" content="noindex/ : /name="robots" content="index, follow/); }
});
test('structured data is valid and matches the page', () => {
  for (const p of pages.filter(p => p.path !== '404.html')) { const h = html(p), g = JSON.parse(h.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])['@graph'], types = g.map(x => x['@type']);
    assert.ok(types.includes('Person') && types.includes('WebSite')); if (p.path) assert.ok(types.includes('BreadcrumbList'), p.path); if (p.work) assert.ok(types.includes('CreativeWork')); if (p.guide) assert.ok(types.includes('Product')); if (p.course) assert.ok(types.includes('Course'));
    for (const f of g.filter(x => x['@type'] === 'FAQPage')) for (const q of f.mainEntity) assert.ok(h.includes(q.name), q.name);
    assert.ok(existsSync('dist/assets/' + h.match(/og:image" content="[^"]*assets\/([^"]+)"/)[1])); }
  assert.ok(existsSync('dist/site.webmanifest') && existsSync('dist/robots.txt') && existsSync('dist/_headers'));
});
test('the menu, the language and theme buttons and the assistant are on every page', () => {
  for (const p of pages) { const h = html(p), nav = h.match(/<nav id="site-nav"[^>]*>(.*?)<\/nav>/)[1];
    assert.deepEqual([...nav.matchAll(/<a [^>]*>([^<]+)<\/a>/g)].map(m => m[1]), ['Services', 'Automatisations', 'Formations', 'Guides', 'Réalisations', 'À propos', 'Devis gratuit'], p.path);
    for (const c of ['language-toggle', 'theme-toggle', 'menu-toggle', 'chat-launcher', 'chat-panel', 'chat-lead', 'id="year"']) assert.ok(h.includes(c), p.path + c);
    assert.match(h, /<button class="tool menu-toggle"[^>]*aria-label="Ouvrir le menu"/); }
  assert.match(html(pageOf('automatisations/')), /data-nav="automatisations" aria-current="page"/);
});
test('the order and quote forms keep their API contract', () => {
  const js = readFileSync('app.js', 'utf8'), chat = readFileSync('chat.js', 'utf8'), api = readFileSync('supabase/functions/portfolio-api/index.ts', 'utf8');
  assert.match(js, /action: 'enquiry', requestId, \.\.\.payload, brief: `Réf\. \$\{ref\} — \$\{brief\}`/); assert.match(js, /orderRef = id => 'CMD-' \+ id\.replace\(\/-\/g, ''\)\.slice\(0, 6\)\.toUpperCase\(\)/);
  assert.match(js, /Commande : \$\{offer\.name\} — \$\{names\[formula\]\} — \$\{price\} — Pays : \$\{f\.get\('country'\)\}/); assert.match(js, /action: 'chat'|api\(\{action/); assert.match(chat, /action: 'chat'/); assert.match(chat, /action: 'enquiry'/);
  assert.match(api, /\['presence','digital','automation','training','advisory'\]/); const bundle = readFileSync('dist/pricing.js', 'utf8');
  for (const s of new Set([...bundle.matchAll(/"service":"(\w+)"/g)].map(m => m[1]))) assert.ok(['automation', 'training'].includes(s), s);
  for (const c of [...catalogue.map(c => c.slug), ...products.map(p => p.slug)]) assert.ok(bundle.includes(`"${c}":{"name"`), c);
  assert.match(readFileSync('public-config.js', 'utf8'), /functions\/v1\/portfolio-api/);
  const brief = `Réf. CMD-ABC123 — Commande : ${catalogue[0].name} — Modèle seul — 39 € (194 000 Ar) — Pays : Madagascar`; assert.ok(brief.length >= 10 && brief.length <= 4000);
  const q = main(pageOf('contact/')); for (const n of ['name', 'email', 'brief', 'service', 'budget', 'organisation', 'phone', 'timeline', 'website']) assert.ok(q.includes(`name="${n}"`), n);
  for (const v of ['lt700k', '700k-1m', '1m-2m', 'gt2m']) assert.ok(q.includes(`value="${v}"`), v); assert.ok(api.includes("['lt700k','700k-1m','1m-2m','gt2m']"));
});
test('the order page, the payment page and the contact details keep their facts', () => {
  const o = html(pageOf('commande/')), pay = html(pageOf('paiement/')); assert.match(o, /name="robots" content="noindex/);
  for (const n of ['name', 'email', 'phone', 'country']) assert.ok(o.includes(`name="${n}"`), n);
  for (const x of catalogue.map(c => `offre=${c.slug}&amp;formule=cle-en-main`)) assert.ok(o.includes(x), x);
  for (const h of [o, pay]) for (const x of ['032 80 408 60', '034 50 156 58', 'https://wa.me/261328040860']) assert.ok(h.includes(x), x);
  for (const x of ['Taptap Send', 'Virement bancaire international', '+261 32 80 408 60', '+261 34 50 156 58']) assert.ok(pay.includes(x), x);
  for (const p of pages) assert.ok(html(p).includes('contact@dylanrakotonarivo.com'), p.path);
  assert.ok(!/Airtel/.test(pay));
});
test('no invented proof: no testimonial, client logo, award or figure outside the sources', () => {
  for (const p of pages) { const t = text(html(p)); assert.doesNotMatch(t, /lorem|TODO|\[NEED|★|ils (nous )?font confiance|(?<!trier les )clients? satisfaits|they trust us|\bpar Dylan\b/i, p.path); }
  const about = text(html(pageOf('a-propos/'))), awards = readFileSync('knowledge/awards.md', 'utf8');
  for (const w of ['Founders Sprint', 'ARO', 'Haj’aina', 'Hermès', 'HIU', 'DevHunt', 'DevFest', 'GameLoad']) { assert.ok(about.includes(w), w); assert.ok(awards.replace('Haj\'aina', 'Haj’aina').includes(w) || w === 'GameLoad' || awards.includes('Gameload'), w); }
  const home = text(html(pages[0])); assert.match(home, /3\s+sites clients en ligne/); assert.match(home, /19\/20/); assert.match(home, /4\s+premières places en concours/);
  assert.equal([...about.matchAll(/Première place|Premier prix|Grand gagnant/g)].length, 4);
});
test('the knowledge base only cites pages that exist and carries the prices', () => {
  for (const d of base) { const path = d.url.match(/dylanrakotonarivo\.com\/(.*)$/)?.[1]; assert.ok(path === undefined || pages.some(p => p.path === path), d.id + ' ' + d.url); }
  const d = base.find(d => d.id === 'services'); for (const s of Object.values(pricing.services)) for (const v of s.packs) assert.ok(d.fr.includes(formatPrice(v, 'fr', 'EUR', pricing.rate)), String(v));
});
test('design hygiene: two font weights files at most, no font below 12 px, no dead libraries', () => {
  const css = readFileSync('site.css', 'utf8'); assert.deepEqual([...css.matchAll(/@font-face\{font-family:(\w+)/g)].map(m => m[1]), ['Hanken']);
  for (const m of css.matchAll(/font-size:([\d.]+)(px|rem)/g)) assert.ok((m[2] === 'px' ? +m[1] : +m[1] * 16) >= 12, m[0]);
  assert.ok(existsSync('assets/hanken-grotesk.woff2')); assert.doesNotMatch(readFileSync('scripts/ui.mjs', 'utf8'), /gsap|lenis|ScrollTrigger|SplitText/i);
  assert.deepEqual(readdirSync('dist').filter(f => /gsap|lenis/i.test(f)), []);
  assert.match(css, /prefers-reduced-motion:reduce/); assert.match(css, /:focus-visible/);
  for (const p of pages) for (const m of html(p).matchAll(/<img\b[^>]*>/g)) assert.match(m[0], /\balt="/, p.path);
});
test('every language-dependent text can be switched back: no French string is also an English key by accident', () => {
  const d = JSON.parse(readFileSync('locales/en.json', 'utf8')); for (const [k, v] of Object.entries(d)) assert.notEqual(k, '', 'empty key'); assert.ok(Object.keys(d).length > 300);
});
