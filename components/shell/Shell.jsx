// Every page: skip link, header, main content, footer, assistant and the motion layer.
import Header from './Header';
import Footer from './Footer';
import Chat from './Chat';
import Motion from './Motion';
import { Sprite } from '@/components/ui/icons';
import { JsonLd } from '@/lib/seo';
import { href, load, LOCALES } from '@/lib/i18n';

export default function Shell({ l, path, nav = '', jsonld = [], children }) {
  const { t } = load(l);
  const banner = path.includes('nom-de-domaine-gratuit') ? null : { ...t.v5.banner, href: href(l, '/boutique/nom-de-domaine-gratuit/'), close: t.v5.close };
  return (
    <>
      {jsonld.length > 0 && <JsonLd graph={jsonld} />}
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
