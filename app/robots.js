import { SITE, LOCALES } from '@/content/data.mjs';
import { href } from '@/lib/format';

export const dynamic = 'force-static';

export default function robots() {
  return { rules: { userAgent: '*', allow: '/', disallow: LOCALES.map(l => href(l, '/commande/')) }, sitemap: `${SITE}sitemap.xml` };
}
