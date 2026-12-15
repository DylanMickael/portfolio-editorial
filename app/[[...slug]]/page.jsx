import { allSlugs, partsFor } from '../../lib/site.mjs';
import { SITE } from '../../site/content/data.mjs';

export const dynamicParams = false;
export function generateStaticParams() { return allSlugs(); }

export const viewport = {
  width: 'device-width', initialScale: 1, viewportFit: 'cover',
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f8f7f5' }, { media: '(prefers-color-scheme: dark)', color: '#13100e' }],
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = partsFor(slug);
  return {
    metadataBase: new URL(SITE),
    title: { absolute: p.title },
    description: p.description,
    robots: p.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    alternates: { canonical: p.canonical, ...(p.alternates ? { languages: p.alternates } : {}) },
    openGraph: { type: 'website', siteName: p.siteName, locale: p.ogLocale, title: p.title, description: p.description, url: p.canonical, images: [{ url: `${SITE}assets/${p.og}`, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image' },
    icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }], apple: '/assets/icon-180.png' },
    manifest: '/site.webmanifest',
  };
}

// The page body comes from the site templates, unchanged, so the render stays identical.
export default async function Page({ params }) {
  const { slug } = await params;
  return <div id="page" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: partsFor(slug).body }} />;
}
