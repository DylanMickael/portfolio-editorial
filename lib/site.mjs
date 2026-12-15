// Every page of the site, built once from the templates in site/, then served by the Next.js routes.
import { buildPages } from '../site/pages.mjs';
import { PARTS } from '../site/layout.mjs';
import { LOCALES } from '../site/content/data.mjs';
import fr from '../site/content/fr.mjs';
import en from '../site/content/en.mjs';
import catFr from '../site/content/catalogue.fr.mjs';
import catEn from '../site/content/catalogue.en.mjs';

const content = { fr: [fr, catFr], en: [en, catEn] };
let paths;
function ensure() {
  if (paths) return;
  paths = [];
  for (const l of LOCALES) for (const p of buildPages(l, ...content[l])) if (!p.path.endsWith('.html')) paths.push([l, p.path]);
}
// '/en/boutique/x/' <-> ['en', 'boutique', 'x']
export function allSlugs() {
  ensure();
  return paths.map(([l, p]) => ({ slug: [...(l === 'fr' ? [] : [l]), ...p.split('/').filter(Boolean)] }));
}
export function partsFor(slug = []) {
  ensure();
  const l = LOCALES.includes(slug[0]) && slug[0] !== 'fr' ? slug[0] : 'fr';
  const rest = l === 'fr' ? slug : slug.slice(1);
  return PARTS.get(l + (rest.length ? `/${rest.join('/')}/` : '/'));
}
