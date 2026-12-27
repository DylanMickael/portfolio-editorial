import { SITE, LOCALES } from '@/content/data.mjs';
import { href } from '@/lib/format';
import { INDEXABLE } from '@/lib/routes';
import UPDATED from '@/content/updated.json';

export const dynamic = 'force-static';
const url = (l, path) => SITE + href(l, path).replace(/^\//, '');

export default function sitemap() {
  // Last real change of each page (npm run build:updated), not the build date.
  return LOCALES.flatMap(l => INDEXABLE.map(path => ({
    url: url(l, path),
    lastModified: UPDATED[path],
    alternates: { languages: Object.fromEntries([...LOCALES.map(x => [x, url(x, path)]), ['x-default', url('fr', path)]]) },
  })));
}
