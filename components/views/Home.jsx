// Home: personal brand + landing page (ux/06-concept-v5.md).
import Shell from '@/components/shell/Shell';
import { ArrowLink, Button, Devices, Label, Money, Tags, Title, TwoDoors } from '@/components/ui/blocks';
import { Rich } from '@/components/ui/text';
import { Icon } from '@/components/ui/icons';
import Faq from '@/components/ui/Faq';
import { Dialog, DialogButton, HowTimeline, MagicCard, ServicesScroller } from '@/components/ui/interactive';
import { SITE, CONTACT, SERVICES, GUIDES, TEMPLATES, WORKS, eurFromAr, arFromEur } from '@/content/data.mjs';
import { href, fill, load } from '@/lib/i18n';
import { products } from '@/lib/products';
import { cx } from '@/lib/cx';
import { metadata, person } from '@/lib/seo';
import HeroPhoto from '@/components/ui/HeroPhoto';

// Hero portraits under comparison; the first one is shown, ?p=n previews the others.
const HERO_PHOTOS = [
  { src: '/assets/profil-dylan.webp', w: 640, h: 800 },
  { src: '/assets/hero-dylan-2.webp', w: 1280, h: 1600 },
  { src: '/assets/hero-dylan-3.webp', w: 1024, h: 1280 },
  { src: '/assets/hero-dylan-4.webp', w: 1024, h: 1280 },
  { src: '/assets/hero-dylan-5.webp', w: 1024, h: 1280 },
  { src: '/assets/hero-dylan-6.webp', w: 1024, h: 1280 },
];

export const homeMeta = l => { const { t } = load(l); return metadata(l, '/', { title: t.meta.homeTitle, description: t.meta.homeDesc }); };

const firstPack = slug => SERVICES.find(x => x.slug === slug).packs[0];
const WALL_SHOTS = ['miel-desktop-720', 'wf-clients-google-maps', 'ades-workbench-720', 'wf-avis-google', 'wf-prospects-crm', 'jk-desktop-720', 'wf-onboarding-client', 'gazela-desktop-720', 'ades-knowledge-720', 'wf-devis-pdf', 'miel-page-720', 'wf-rendez-vous-rappels', 'wf-publication-reseaux', 'ades-terminal-720', 'wf-support-email-ia', 'jk-page-720', 'wf-relance-factures'];
const WALL_SPEEDS = [38, 46, 42, 50, 44, 40, 48, 36, 52];
const FAN = [['cyber.webp', 555, 695], ['slam.webp', 542, 720], ['gameload.webp', 600, 800], ['hajaina.webp', 1440, 900], ['facebook-0-720.webp', 720, 514]];

/** Tilted wall of project screenshots scrolling under the hero. */
function ProjectWall() {
  return (
    <div className="vw" aria-hidden="true"><div className="vw-in">
      {WALL_SPEEDS.map((speed, i) => {
        const column = Array.from({ length: 5 }, (_, k) => WALL_SHOTS[(i * 5 + k * 2) % WALL_SHOTS.length]);
        return <div key={i} className="vw-c" style={{ '--d': `${speed}s` }}>{[...column, ...column].map((f, k) => <img key={k} src={`/assets/${f}.webp`} width="720" height="450" alt="" loading="lazy" />)}</div>;
      })}
    </div></div>
  );
}

function ShopTile({ l, t, p, className }) {
  return (
    <MagicCard href={href(l, `/boutique/${p.slug}/`)} className={cx('vb-t', className)}>
      <div className={`vb-v ${p.shot ? 'sh' : 'cvr'}`} style={{ '--g': p.glow }}>
        {p.shot ? <img src={p.shot} width="1200" height="750" alt="" loading="lazy" /> : <img src={p.img} width="600" height="849" alt="" loading="lazy" />}
      </div>
      <div className="vb-x"><span className="vb-k">{p.kicker}</span><h3>{p.name}</h3><p>{p.text}</p><Money l={l} eur={p.from[0]} ar={p.from[1]} was={p.was} pre={p.kind === 'formation' || p.kind === 'template' ? t.common.from : ''} /></div>
    </MagicCard>
  );
}

export default function Home({ l }) {
  const { t, cat } = load(l);
  const V = t.v5, H = t.home, wk = t.works, sh = t.shop;
  const list = products(t, cat), pick = slug => list.find(p => p.slug === slug);
  const maps = TEMPLATES.find(x => x.slug === 'clients-google-maps');
  const g0 = GUIDES[0], G0 = sh.guides[g0.slug];
  const doors = [
    { key: 'found', img: '/assets/jk-desktop.webp', url: 'jk-glow.com', price: [eurFromAr(firstPack('site-web')), firstPack('site-web')], to: '/services/site-web/' },
    { key: 'chosen', img: '/assets/wf-clients-google-maps.webp', url: 'n8n · clients Google Maps', price: [maps.price[0], arFromEur(maps.price[0])], to: '/boutique/clients-google-maps/' },
    { key: 'time', img: '/assets/ades-workbench.webp', url: 'ades · workspace', price: [eurFromAr(firstPack('automatisation-ia')), firstPack('automatisation-ia')], to: '/services/automatisation-ia/' },
    { key: 'start', img: '/assets/dylan-at-work.webp', url: 'dylanrakotonarivo.com', price: [eurFromAr(firstPack('accompagnement')), firstPack('accompagnement')], to: '/services/accompagnement/' },
  ].map(d => {
    const D = V.doors[d.key];
    return { ...d, tag: D.tag, q: D.q, a: D.a, gets: D.gets, price: <Money l={l} eur={d.price[0]} ar={d.price[1]} pre={V.from} />, more: <ArrowLink href={href(l, d.to)}>{D.more}</ArrowLink> };
  });
  const jsonld = [person(t), { '@type': 'WebSite', '@id': SITE + '#site', url: SITE, name: t.meta.siteName, inLanguage: l, publisher: { '@id': SITE + '#dylan' } }, { '@type': 'ProfessionalService', name: t.meta.siteName, url: SITE, areaServed: 'Worldwide', founder: { '@id': SITE + '#dylan' }, email: CONTACT.email }];

  return (
    <Shell l={l} path="/" jsonld={jsonld}>
      <section className="vh vh2">
        <HeroPhoto photos={HERO_PHOTOS} alt={V.photoAlt} />
        <div className="w vh-c">
          <h1 data-split><Rich text={V.h1} l={l} /></h1>
          <p className="sub" data-up>{V.sub}</p>
          <div className="cta" data-up><Button href={href(l, '/contact/')}>{V.cta1}</Button><Button href={href(l, '/boutique/')} kind="s">{V.cta2}</Button></div>
          <ul className="vh-st" data-up>{V.stats.map(([n, x]) => <li key={x}><b data-count={n}>{n}</b><span>{x}</span></li>)}</ul>
        </div>
        <div className="w vh-live" data-up><span>{V.liveLabel}</span>{WORKS.map(w => <a key={w.slug} href={href(l, `/realisations/${w.slug}/`)}>{wk.items[w.slug].name}</a>)}</div>
      </section>
      <section className="vwb" aria-hidden="true"><ProjectWall /></section>

      <section className="sec vs" id="services"><div className="w">
        <div className="vs-h"><Label>{V.pillLabel}</Label><Title>{V.pillTitle}</Title><p>{V.pillSub}</p></div>
        <ServicesScroller doors={doors} />
      </div></section>

      <section className="sec va" id="realisations">
        <div className="w">
          <div className="va-h"><div><Label>{V.worksLabel}</Label><Title>{V.worksTitle}</Title><p>{V.worksSub}</p></div></div>
          <div className="va-g">
            {WORKS.map(w => {
              const W = wk.items[w.slug];
              return (
                <article key={w.slug} className="va-k">
                  <div className="va-v"><Devices img={w.img} mobile={w.mobile} alt={W.alt} /></div>
                  <div className="va-x"><small>{W.sector}</small><h3><DialogButton className="va-c" target={`dlg-${w.slug}`}>{W.name}</DialogButton></h3><span className="va-m">{V.open}<Icon id="pl" /></span></div>
                </article>
              );
            })}
          </div>
        </div>
        {WORKS.map(w => {
          const W = wk.items[w.slug];
          return (
            <Dialog key={w.slug} className="vd" id={`dlg-${w.slug}`} label={W.name} closeLabel={V.close}>
              <small>{W.sector}</small><h3>{W.name}</h3>
              <img src={w.img} width="1440" height="900" alt={W.alt || ''} loading="lazy" />
              <div className="vd-g"><div><b>{V.need}</b><p>{W.need}</p></div><div><b>{V.answer}</b><p>{W.answer}</p></div></div>
              <Tags items={w.tools} />
              <div className="cta"><Button href={href(l, `/realisations/${w.slug}/`)}>{V.read}</Button>{w.url && <Button href={w.url} kind="s" external>{V.visit}</Button>}</div>
            </Dialog>
          );
        })}
      </section>

      <section className="sec vb" id="boutique"><div className="w">
        <div className="vs-h"><Label>{V.shopLabel}</Label><Title>{V.shopTitle}</Title><p>{V.shopSub}</p></div>
        <div className="vb-g">
          <MagicCard href={href(l, `/boutique/${g0.slug}/`)} className="vb-t vb-hero">
            <span className="vb-new">{V.launch}</span>
            <div className="vb-v cvr" style={{ '--g': g0.glow }}><img src={g0.cover} width="600" height="849" alt="" loading="lazy" /></div>
            <div className="vb-x"><span className="vb-k">{sh.guideKind} · {fill(sh.pagesLabel, { n: g0.pages })}</span><h3>{G0.name}</h3><p>{G0.description}</p><div className="vb-f"><Money l={l} was={g0.was} eur={g0.price} ar={arFromEur(g0.price)} /><span className="btn p">{V.banner.cta}</span></div></div>
          </MagicCard>
          <ShopTile l={l} t={t} p={pick('clients-google-maps')} className="vb-w" />
          <ShopTile l={l} t={t} p={pick('video-marketing-claude')} />
          <ShopTile l={l} t={t} p={pick('agents-ia')} />
          <MagicCard className="vb-t vb-pay"><div className="vb-x">
            <span className="vb-k">{H.payLabel}</span><h3>{V.payTitle}</h3><p>{V.payText}</p>
            <div className="pays">{H.payMethods.map(([m, s]) => <span key={m}>{m}<small>{s}</small></span>)}</div>
            <ArrowLink href={href(l, '/paiement/')}>{H.howMore}</ArrowLink>
          </div></MagicCard>
        </div>
        <p className="mt-8"><ArrowLink href={href(l, '/boutique/')}>{V.shopAll}</ArrowLink></p>
      </div></section>

      <section className="sec vt" id="deroule">
        <HowTimeline label={<Label>{V.howLabel}</Label>} title={<Title>{V.howTitle}</Title>} tabs={H.howTabs} lists={H.how} />
      </section>

      <section className="sec vm" id="qui"><div className="w vm-g">
        <div className="vf" aria-hidden="true">{FAN.map(([f, w, h], i) => <img key={f} className="vf-c" style={{ '--i': i - 2, '--y': Math.abs(i - 2), zIndex: 5 - Math.abs(i - 2) }} src={`/assets/${f}`} width={w} height={h} alt="" loading="lazy" />)}</div>
        <div>
          <Label>{V.meLabel}</Label><Title>{V.meTitle}</Title><p className="sub mt-[22px]">{V.meText}</p>
          <dl className="vm-f">{V.meFacts.map(([k, x]) => <div key={k}><dt>{k}</dt><dd>{x}</dd></div>)}</dl>
          <p className="mt-[26px]"><ArrowLink href={href(l, '/a-propos/')}>{V.meMore}</ArrowLink></p>
        </div>
      </div></section>

      <Faq l={l} label={t.common.faqLabel} title={H.faqTitle} sub={`[${H.faqMore}](/questions/)`} items={H.faq} />

      <TwoDoors
        a={{ title: V.endTitle, text: V.endText, action: <Button href={href(l, '/contact/')}>{V.cta1}</Button> }}
        b={{ ...H.endB, action: <Button href={href(l, '/boutique/')} kind="s">{V.cta2}</Button> }}
        big={H.endBig}
      />
    </Shell>
  );
}
