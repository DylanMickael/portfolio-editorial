// Language-neutral data: prices, slugs, images, contacts. Texts live in fr.mjs / en.mjs / mg.mjs.
// Prices: the ONLY place to change them. Services and formations in ariary, shop in euros.
export const SITE = 'https://dylanrakotonarivo.com/';
// Published languages. Malagasy (content/mg.mjs) waits for a native review before it goes back in.
export const LOCALES = ['fr', 'en'];
export const DRAFT_LOCALES = ['mg'];
export const RATE = 4980; // Ar per euro, indicative (4 979 Ar on 2026-12-01)

export const CONTACT = {
  email: 'contact@dylanrakotonarivo.com',
  whatsapp: '261328040860',
  orange: '032 80 408 60', orangeIntl: '+261 32 80 408 60',
  mvola: '034 50 156 58', mvolaIntl: '+261 34 50 156 58',
  github: 'https://github.com/DylanMickael',
  linkedin: 'https://mg.linkedin.com/in/dylan-rakotonarivo',
  facebook: 'https://www.facebook.com/dylan.mickael.58',
};

// Euros shown first, ariary below (owner rule). Euro rounded to 5, ariary to 1 000.
export const eurFromAr = ar => Math.round(ar / RATE / 5) * 5;
export const arFromEur = eur => Math.round(eur * RATE / 1000) * 1000;

// Services (quote-based). `key` matches the API enum.
export const SERVICES = [
  { slug: 'site-web', thumb: '/assets/gazela-desktop-720.webp', key: 'presence', packs: [699000, 1200000, 2000000], works: ['miel', 'jk', 'gazela'], img: '/assets/miel-desktop.webp', glow: '#ffb48c', bg: '#22150e', avatar: '/assets/miel-mobile.webp' },
  { slug: 'application-metier', thumb: '/assets/ades-dashboard-720.webp', key: 'digital', packs: [990000, 1500000, 2000000], works: ['ades'], img: '/assets/ades-dashboard.webp', glow: '#ffcf87', bg: '#221a0d', avatar: '/assets/ades-mobile.webp' },
  { slug: 'automatisation-ia', thumb: '/assets/ades-terminal-720.webp', key: 'automation', packs: [699000, 1100000, 1800000], works: ['ades'], img: '/assets/ades-knowledge.webp', glow: '#ff9c8c', bg: '#261210', avatar: '/assets/ades-mobile.webp' },
  { slug: 'accompagnement', thumb: '/assets/soutenance-jury.webp', key: 'advisory', packs: [699000, 990000, 1900000], works: ['ades', 'miel'], img: '/assets/dylan-at-work.webp', glow: '#c8d2de', bg: '#14181e', avatar: '/assets/dylan-avatar.webp' },
];

// Formations: price per person, ariary. Pack 0 is the PDF course (bought online), 1-2 need a date.
export const FORMATION_PACKS = [49000, 179000, 399000];
export const FORMATIONS = [
  { slug: 'site-claude', hours: 5, glow: '#ffb48c' },
  { slug: 'agents-ia', hours: 6, glow: '#bda8ff' },
  { slug: 'pitch-presentation', hours: 6, glow: '#ffcf87' },
];

// Shop: guides and automation templates, euros. `was`: crossed-out price of a promotion. price 0: free guide, e-mail only (no payment step). isNew: shown first with the « Nouveau » badge and in the banner. Guides show their cover only: the content is sold. Templates: [DIY, turnkey].
export const GUIDES = [
  { slug: 'video-publicitaire-ia', price: 0, was: 12, pages: 25, glow: '#ffb48c', cover: '/assets/cover-video-publicitaire-ia.webp', isNew: true },
  { slug: 'nom-de-domaine-gratuit', price: 7, was: 12, pages: 15, glow: '#8cbcff', cover: '/assets/cover-nom-de-domaine-gratuit.webp' },
  { slug: 'pack-domaine-serveur', price: 12, was: 14, pages: 29, glow: '#ffcf87', cover: '/assets/cover-pack-domaine-serveur.webp' },
  { slug: 'serveur-gratuit', price: 7, pages: 14, glow: '#bda8ff', cover: '/assets/cover-serveur-gratuit.webp' },
  { slug: 'video-marketing-claude', price: 9, pages: 28, glow: '#ffb48c', cover: '/assets/cover-video-marketing-claude.webp' },
];
export const TEMPLATES = [
  { slug: 'clients-google-maps', price: [49, 349], cat: 'sales', glow: '#8cbcff', shot: '/assets/wf-clients-google-maps.webp' },
  { slug: 'relance-factures', price: [39, 290], cat: 'finance', glow: '#ffb48c', shot: '/assets/wf-relance-factures.webp' },
  { slug: 'prospects-crm', price: [39, 299], cat: 'sales', glow: '#ffcf87', shot: '/assets/wf-prospects-crm.webp' },
  { slug: 'rendez-vous-rappels', price: [29, 149], cat: 'booking', glow: '#8cbcff', shot: '/assets/wf-rendez-vous-rappels.webp' },
  { slug: 'onboarding-client', price: [49, 390], cat: 'clients', glow: '#bda8ff', shot: '/assets/wf-onboarding-client.webp' },
  { slug: 'devis-pdf', price: [39, 249], cat: 'finance', glow: '#ffb48c', shot: '/assets/wf-devis-pdf.webp' },
  { slug: 'publication-reseaux', price: [29, 199], cat: 'marketing', glow: '#ff9c8c', shot: '/assets/wf-publication-reseaux.webp' },
  { slug: 'support-email-ia', price: [49, 349], cat: 'clients', glow: '#bda8ff', shot: '/assets/wf-support-email-ia.webp' },
  { slug: 'avis-google', price: [19, 129], cat: 'marketing', glow: '#ff9c8c', shot: '/assets/wf-avis-google.webp' },
];

// Case studies (fixed list of four, owner decision).
export const WORKS = [
  { slug: 'miel', url: 'https://mielcorporate.com/fr/', img: '/assets/miel-desktop.webp', mobile: '/assets/miel-mobile.webp', long: '/assets/miel-page.webp', og: 'og-miel.jpg', tools: ['WordPress', 'Roots Sage'] },
  { slug: 'jk', url: 'https://jk-glow.com/', img: '/assets/jk-desktop.webp', mobile: '/assets/jk-mobile.webp', long: '/assets/jk-page.webp', og: 'og-jk.jpg', tools: ['WordPress', 'Roots Sage'] },
  { slug: 'gazela', url: 'https://association-gazela.com/', img: '/assets/gazela-desktop.webp', mobile: '/assets/gazela-mobile.webp', og: 'og-gazela.jpg', tools: ['WordPress'] },
  { slug: 'ades', url: '', img: '/assets/ades-dashboard.webp', mobile: '/assets/ades-mobile.webp', extra: ['/assets/ades-workbench.webp', '/assets/ades-knowledge.webp', '/assets/ades-terminal.webp'], og: 'og-ades.jpg', tools: ['LLM', 'MCP', 'Salesforce', 'Docker'] },
];

// Everything that can be put in the basket. id = "<kind>:<slug>:<option>".
export function catalogItems() {
  const items = [];
  for (const g of GUIDES) items.push({ id: `guide:${g.slug}:0`, kind: 'guide', slug: g.slug, option: 0, eur: g.price, payNow: g.price > 0, free: g.price === 0, api: 'training' });
  for (const t of TEMPLATES) t.price.forEach((p, o) => items.push({ id: `template:${t.slug}:${o}`, kind: 'template', slug: t.slug, option: o, eur: p, payNow: o === 0, api: 'automation' }));
  for (const f of FORMATIONS) FORMATION_PACKS.forEach((ar, o) => items.push({ id: `formation:${f.slug}:${o}`, kind: 'formation', slug: f.slug, option: o, ar, eur: eurFromAr(ar), payNow: o === 0, api: 'training' }));
  return items.map(i => ({ ...i, ar: i.ar ?? arFromEur(i.eur) }));
}
