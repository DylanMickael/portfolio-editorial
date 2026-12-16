import { SITE, LOCALES } from '@/content/data.mjs';
import { href } from '@/lib/format';
import { INDEXABLE } from '@/lib/routes';

export const dynamic = 'force-static';
const url = (l, path) => SITE + href(l, path).replace(/^\//, '');

export default function sitemap() {
  const lastModified = new Date().toISOString().slice(0, 10);
  return LOCALES.flatMap(l => INDEXABLE.map(path => ({
    url: url(l, path),
    lastModified,
    alternates: { languages: Object.fromEntries([...LOCALES.map(x => [x, url(x, path)]), ['x-default', url('fr', path)]]) },
  })));
}
