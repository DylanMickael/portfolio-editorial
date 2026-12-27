// Page metadata (title, description, canonical, hreflang, Open Graph) and the JSON-LD helpers.
import { SITE, CONTACT, LOCALES } from '../content/data.mjs';
import { href, load } from './i18n';

const ogLocale = { fr: 'fr_FR', en: 'en_US', mg: 'mg_MG' };
const absolute = (l, path) => SITE + href(l, path).replace(/^\//, '');
const trimDot = s => String(s).replace(/\.$/, '');

/** Title: an SEO override if the content has one, else "Page · Site" when it fits in 62 characters. */
export function pageTitle(t, path, title) {
  const seo = t.seo?.[path];
  if (seo) return seo[0];
  const long = `${trimDot(title)} · ${t.meta.siteName}`;
  return title === t.meta.siteName || long.length > 62 ? trimDot(title) : long;
}

/** Description: the override, else the text cut at a word near 158 characters. */
export function pageDescription(t, path, description) {
  const seo = t.seo?.[path];
  if (seo) return seo[1];
  return description.length <= 160 ? description : description.slice(0, 158).replace(/[\s,;:–—-]+\S*$/, '') + '…';
}

/** Next.js metadata for one page of one locale. */
export function metadata(l, path, { title, description, noindex = false, og = l === 'en' ? 'og-site-en.jpg' : 'og-site.jpg' }) {
  const { t } = load(l);
  const full = pageTitle(t, path, title), desc = pageDescription(t, path, description), canonical = absolute(l, path);
  return {
    metadataBase: new URL(SITE),
    title: { absolute: full },
    description: desc,
    robots: noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    alternates: {
      canonical,
      ...(noindex ? {} : { languages: Object.fromEntries([...LOCALES.map(x => [x, absolute(x, path)]), ['x-default', absolute('fr', path)]]) }),
    },
    openGraph: { type: 'website', siteName: t.meta.siteName, locale: ogLocale[l], title: full, description: desc, url: canonical, images: [{ url: `${SITE}assets/${og}`, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image' },
    icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/assets/favicon-96.png', type: 'image/png', sizes: '96x96' }, { url: '/assets/favicon-48.png', type: 'image/png', sizes: '48x48' }], apple: '/assets/icon-180.png' },
    manifest: '/site.webmanifest',
  };
}

const ID = { person: SITE + '#dylan', business: SITE + '#service', site: SITE + '#site' };
const ADDRESS = { '@type': 'PostalAddress', addressLocality: 'Antananarivo', addressCountry: 'MG' };
/** Where the services are offered: on site in Madagascar, remotely anywhere (as the FAQ says). */
export const AREA = [{ '@type': 'Country', name: 'Madagascar' }, { '@type': 'Place', name: 'Worldwide' }];
export const sellerRef = { '@id': ID.business };

export const person = t => ({ '@type': 'Person', '@id': ID.person, name: t.meta.siteName, alternateName: 'Dylan Mickaël Rakotonarivo', jobTitle: t.meta.jobTitle, description: t.meta.identity, knowsAbout: t.meta.knowsAbout, alumniOf: { '@type': 'CollegeOrUniversity', name: 'École Nationale d’Informatique (ENI), Fianarantsoa' }, url: SITE, image: SITE + 'assets/profil-dylan.webp', email: CONTACT.email, address: ADDRESS, worksFor: { '@id': ID.business }, sameAs: [CONTACT.github, CONTACT.linkedin] });

/** The business behind every service and product (provider and seller point here). */
export const business = (l, t) => ({ '@type': 'ProfessionalService', '@id': ID.business, name: t.meta.siteName, description: t.meta.identity, url: absolute(l, '/'), image: SITE + 'assets/profil-dylan.webp', email: CONTACT.email, telephone: CONTACT.orangeIntl, address: ADDRESS, areaServed: AREA, founder: { '@id': ID.person }, knowsAbout: t.meta.knowsAbout, sameAs: [CONTACT.github, CONTACT.linkedin] });

export const website = (l, t) => ({ '@type': 'WebSite', '@id': ID.site, url: SITE, name: t.meta.siteName, inLanguage: ['fr', 'en'], publisher: { '@id': ID.person } });

/**
 * Nodes every page carries: the person, the business, the site and the page itself with its last real change
 * (content/updated.json). A WebPage subtype the view already declares (ProfilePage, ContactPage, FAQPage) becomes the page node.
 */
export function pageGraph(l, t, path, graph, dateModified) {
  const page = { '@id': absolute(l, path) + '#page', url: absolute(l, path), inLanguage: l, isPartOf: { '@id': ID.site }, about: { '@id': ID.person }, ...(dateModified ? { dateModified } : {}) };
  const subtype = graph.findIndex(n => ['ProfilePage', 'ContactPage', 'FAQPage', 'CollectionPage'].includes(n['@type']));
  const rest = subtype < 0 ? [...graph, { '@type': 'WebPage', ...page }] : graph.map((n, i) => (i === subtype ? { ...n, ...page } : n));
  return [person(t), business(l, t), website(l, t), ...rest];
}

/** Breadcrumb list from [name, path] pairs, starting with the home page. */
export const breadcrumbs = (l, t, ...items) => ({ '@type': 'BreadcrumbList', itemListElement: [[t.common.home, '/'], ...items].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(l, path) })) });

export const pageUrl = absolute;

/** Structured data, rendered as one @graph. */
export function JsonLd({ graph }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
