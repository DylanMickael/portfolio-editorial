// /llms.txt (llmstxt.org): what the site is about, for AI assistants, built from the same content and prices as
// the pages, so it never drifts from them.
import { SITE, CONTACT, SERVICES, GUIDES, TEMPLATES, FORMATIONS, FORMATION_PACKS, WORKS, eurFromAr } from '@/content/data.mjs';
import { load } from '@/lib/i18n';
import { href } from '@/lib/format';

export const dynamic = 'force-static';

const url = (l, path) => SITE + href(l, path).replace(/^\//, '');
// Content strings carry a little HTML and Markdown links: plain text here.
const plain = s => String(s).replace(/<[^>]+>/g, ' ').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\s+/g, ' ').trim();
const euro = n => `${n} €`;
const line = (l, path, name, text) => `- [${plain(name)}](${url(l, path)}): ${plain(text)}`;

export function GET() {
  const { t } = load('fr'), en = load('en').t;
  const sv = t.services.items, wk = t.works.items, gd = t.shop.guides, fo = t.formations.items;
  const cat = load('fr').cat;
  const guide = g => (g.price === 0 ? `gratuit${g.was ? ` (au lieu de ${euro(g.was)})` : ''}, contre une adresse e-mail` : `${euro(g.price)}${g.was > g.price ? ` (au lieu de ${euro(g.was)})` : ''}`);
  const text = [
    `# ${t.meta.siteName}`,
    '',
    `> ${t.meta.identity}`,
    '',
    `Site en français, version anglaise sous ${SITE}en/. Devis gratuit et réponse par e-mail : ${CONTACT.email}.`,
    '',
    '## Services (sur devis)',
    '',
    line('fr', '/services/', t.services.hubLabel, t.services.hubDesc),
    ...SERVICES.map(s => line('fr', `/services/${s.slug}/`, sv[s.slug].name, `${sv[s.slug].lead} Dès ${euro(eurFromAr(s.packs[0]))}.`)),
    '',
    '## Réalisations',
    '',
    line('fr', '/realisations/', t.works.label, t.works.desc),
    ...WORKS.map(w => line('fr', `/realisations/${w.slug}/`, wk[w.slug].name, `${wk[w.slug].sector}. Outils : ${w.tools.join(', ')}.${w.url ? ` Site : ${w.url}` : ''}`)),
    '',
    '## Boutique : formations',
    '',
    ...FORMATIONS.map(f => line('fr', `/boutique/${f.slug}/`, fo[f.slug].name, `${fo[f.slug].promise} Formation de ${f.hours} h, dès ${euro(eurFromAr(FORMATION_PACKS[0]))}.`)),
    '',
    '## Boutique : guides PDF',
    '',
    ...GUIDES.map(g => line('fr', `/boutique/${g.slug}/`, gd[g.slug].name, `${gd[g.slug].description} ${g.pages} pages, ${guide(g)}.`)),
    '',
    '## Boutique : automatisations n8n prêtes à installer',
    '',
    ...TEMPLATES.map(x => { const c = cat.find(c => c.slug === x.slug); return line('fr', `/boutique/${x.slug}/`, c.short, `${c.result} Modèle dès ${euro(x.price[0])}.`); }),
    '',
    '## Infos pratiques',
    '',
    line('fr', '/a-propos/', t.about.label ?? 'À propos', t.seo['/a-propos/']?.[1] ?? ''),
    line('fr', '/questions/', t.questions.label ?? 'Questions fréquentes', t.seo['/questions/']?.[1] ?? ''),
    line('fr', '/paiement/', t.payment.label ?? 'Paiement', t.seo['/paiement/']?.[1] ?? ''),
    line('fr', '/contact/', t.contact.label ?? 'Contact', t.seo['/contact/']?.[1] ?? ''),
    line('fr', '/boutique/', t.shop.label, t.seo['/boutique/']?.[1] ?? ''),
    '',
    '## English version',
    '',
    `- [${en.meta.siteName} (EN)](${url('en', '/')}): ${en.meta.identity}`,
    ...['/services/', '/boutique/', '/realisations/', '/a-propos/', '/questions/', '/contact/'].map(p => `- [${plain(en.seo[p]?.[0] ?? p)}](${url('en', p)})`),
    '',
    '## Optional',
    '',
    ...[['/cgv/', 'cgv'], ['/mentions-legales/', 'mentions'], ['/confidentialite/', 'privacy'], ['/accessibilite/', 'accessibility']].map(([p, k]) => line('fr', p, t.legal[k].title, t.legal[k].desc)),
    `- [GitHub](${CONTACT.github})`,
    `- [LinkedIn](${CONTACT.linkedin})`,
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
