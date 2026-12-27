// Every page: skip link, header, main content, footer, assistant and the motion layer.
import Header from './Header';
import Footer from './Footer';
import Chat from './Chat';
import Motion from './Motion';
import { Sprite } from '@/components/ui/icons';
import { JsonLd, pageGraph } from '@/lib/seo';
import UPDATED from '@/content/updated.json';
import { href, load, LOCALES } from '@/lib/i18n';
import { GUIDES } from '@/content/data.mjs';

export default function Shell({ l, path, nav = '', jsonld = [], children }) {
  const { t } = load(l);
  // The banner promotes the newest guide (isNew in data.mjs), else the domain-name guide; never on the page it links to.
  const fresh = GUIDES.find(g => g.isNew), target = fresh ? fresh.slug : 'nom-de-domaine-gratuit';
  const banner = path.includes(target) ? null : { ...(fresh ? t.v5.bannerNew : t.v5.banner), href: href(l, `/boutique/${target}/`), close: t.v5.close };
  return (
    <>
      {path in UPDATED && <JsonLd graph={pageGraph(l, t, path, jsonld, UPDATED[path])} />}
      <Sprite />
      <a className="skip" href="#main">{t.nav.skip}</a>
      <Header
        t={{ ...t.nav, brand: t.meta.brand }}
        locale={l}
        home={href(l, '/')}
        contact={href(l, '/contact/')}
        links={t.nav.items.map(([key, label, to]) => ({ label, href: href(l, to), current: nav === key }))}
        languages={LOCALES.map(x => ({ locale: x, name: t.langNames[x], href: href(x, path) }))}
        banner={banner}
      />
      <main id="main">{children}</main>
      <Footer l={l} t={t} />
      <Chat t={t.chat} js={t.js} locale={l} />
      <Motion />
    </>
  );
}
