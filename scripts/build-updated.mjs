// Last real change of each indexable page, from git history: content/updated.json.
// The sitemap (lastmod) and each page's WebPage JSON-LD (dateModified) read it, so the dates say when a page's
// text or price last changed, not when the site was last built. Run it before a release: npm run build:updated
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { SERVICES, GUIDES, TEMPLATES, FORMATIONS, WORKS } from '../content/data.mjs';
import { INDEXABLE } from '../lib/routes.js';

const git = args => execFileSync('git', args, { encoding: 'utf8' });
const dates = text => text.split('\n').filter(x => /^\d{4}-\d{2}-\d{2}$/.test(x));

/** Date of the last commit that touched one top-level section of content/fr.mjs (from its key to the next key). */
function section(key) {
  const keys = git(['show', 'HEAD:content/fr.mjs']).split('\n').map(x => x.match(/^  ([a-zA-Z0-9]+): /)?.[1]).filter(Boolean);
  const next = keys[keys.indexOf(key) + 1];
  if (!next) throw new Error(`no section after ${key} in content/fr.mjs`);
  return dates(git(['log', '--format=%cs', '-L', `/^  ${key}: /,/^  ${next}: /:content/fr.mjs`]));
}
/** Date of the last commit whose diff mentions a product, service or case study slug in the content files. */
const slug = s => dates(git(['log', '--format=%cs', '-G', `['"/]${s}['"/]`, '--', 'content/fr.mjs', 'content/data.mjs', 'pricing.json']));
const file = f => dates(git(['log', '--format=%cs', '--', f]));
const latest = (...lists) => lists.flat().sort().at(-1);

const sources = {
  '/': () => latest(section('v5'), section('home'), section('method'), file('components/views/Home.jsx')),
  '/services/': () => latest(section('services'), file('components/views/Services.jsx')),
  '/boutique/': () => latest(section('shop'), section('formations'), ...[...GUIDES, ...TEMPLATES, ...FORMATIONS].map(p => slug(p.slug))),
  '/realisations/': () => latest(section('works'), file('components/views/Works.jsx')),
  '/a-propos/': () => latest(section('about')),
  '/contact/': () => latest(section('contact')),
  '/paiement/': () => latest(section('payment')),
  '/questions/': () => latest(section('questions')),
  ...Object.fromEntries(['/mentions-legales/', '/cgv/', '/confidentialite/', '/accessibilite/'].map(p => [p, () => latest(section('legal'))])),
  ...Object.fromEntries(SERVICES.map(s => [`/services/${s.slug}/`, () => latest(slug(s.slug), section('services'))])),
  ...Object.fromEntries([...GUIDES, ...TEMPLATES, ...FORMATIONS].map(p => [`/boutique/${p.slug}/`, () => latest(slug(p.slug))])),
  ...Object.fromEntries(WORKS.map(w => [`/realisations/${w.slug}/`, () => latest(slug(w.slug))])),
};

const out = {};
for (const path of INDEXABLE) {
  if (!sources[path]) throw new Error(`no source for ${path}: add it to scripts/build-updated.mjs`);
  out[path] = sources[path]();
  if (!out[path]) throw new Error(`no git date for ${path}`);
}
writeFileSync('content/updated.json', JSON.stringify(out, null, 1) + '\n');
console.log(`content/updated.json: ${Object.keys(out).length} pages, ${new Set(Object.values(out)).size} distinct dates`);
