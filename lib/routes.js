// Every indexable page, in sitemap order (French paths; other locales add their prefix).
import { SERVICES, GUIDES, TEMPLATES, FORMATIONS, WORKS } from '../content/data.mjs';

export const INDEXABLE = [
  '/', '/services/', ...SERVICES.map(s => `/services/${s.slug}/`),
  '/boutique/', ...[...GUIDES, ...TEMPLATES, ...FORMATIONS].map(p => `/boutique/${p.slug}/`),
  '/realisations/', ...WORKS.map(w => `/realisations/${w.slug}/`),
  '/a-propos/', '/contact/', '/paiement/', '/questions/',
  '/mentions-legales/', '/cgv/', '/confidentialite/', '/accessibilite/',
];
