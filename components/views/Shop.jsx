// Shop hub and product pages (Gumroad-style: what you get on the left, a sticky buy box on the right).
import Shell from '@/components/shell/Shell';
import BuyBox from '@/components/shop/BuyBox';
import { ArrowLink, Card, CheckList, Cover, Crumbs, Deco, EndCta, Button, Inside, Label, LocList, Money, Was, PageHead, Prose, Tags, Title } from '@/components/ui/blocks';
import { Icon } from '@/components/ui/icons';
import Faq from '@/components/ui/Faq';
import { MagicCard, Shelf, ShelfFilter, Shelves } from '@/components/ui/interactive';
import { SITE, FORMATIONS, FORMATION_PACKS, GUIDES, TEMPLATES, eurFromAr, arFromEur } from '@/content/data.mjs';
import { ar, eur, fill, href, load } from '@/lib/i18n';
import { products } from '@/lib/products';
import { breadcrumbs, metadata, pageUrl, sellerRef } from '@/lib/seo';

const SHELVES = ['', 'formations', 'guides', 'automatisations'];

function ProductCard({ l, t, p }) {
  return <Card href={href(l, `/boutique/${p.slug}/`)} cover={{ kicker: p.kicker, title: p.name, glow: p.glow, img: p.img, shot: p.shot }} title={p.name} text={p.text} price={<>{p.was ? <><Was>{eur(l, p.was)}</Was> </> : `${t.common.from.toLowerCase()} `}{eur(l, p.from[0])}<small>{ar(p.from[1])}</small></>} />;
}

export const shopMeta = l => { const { t } = load(l); return metadata(l, '/boutique/', { title: t.shop.title, description: t.shop.desc }); };

export function ShopHub({ l }) {
  const { t, cat } = load(l);
  const sh = t.shop, V = t.v5, list = products(t, cat), g0 = GUIDES[0], G0 = sh.guides[g0.slug];
  const jsonld = [breadcrumbs(l, t, [sh.label, '/boutique/']), { '@type': 'ItemList', itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: pageUrl(l, `/boutique/${p.slug}/`), name: p.name })) }];
  const shelf = (id, label, sub, kind) => (
    <Shelf id={id}><div className="w">
      <div className="hz-head"><Label>{label}</Label>{sub && <p>{sub}</p>}</div>
      <div className="cards">{list.filter(p => p.kind === kind).map(p => <ProductCard key={p.slug} l={l} t={t} p={p} />)}</div>
    </div></Shelf>
  );
  return (
    <Shell l={l} path="/boutique/" nav="boutique" jsonld={jsonld}>
      <Shelves>
        <PageHead l={l} crumbs={[[t.common.home, href(l, '/')], [sh.label]]} label={sh.label} title={sh.title} sub={sh.sub} aside={<ShelfFilter options={sh.filters.map((f, i) => [SHELVES[i], f])} />} />
        <section className="sec t0 lx-s"><div className="w">
          <MagicCard href={href(l, `/boutique/${g0.slug}/`)} className="lx">
            <span className="vb-new">{g0.isNew ? sh.newFree : V.launch}</span>
            <div className="vb-v cvr lx-v" style={{ '--g': g0.glow }}><img src={g0.cover} width="600" height="849" alt="" loading="lazy" /></div>
            <div className="lx-x"><span className="vb-k">{sh.guideKind} · {fill(sh.pagesLabel, { n: g0.pages })}</span><h2>{G0.name}</h2><p>{G0.description}</p><div className="vb-f"><Money l={l} was={g0.was} eur={g0.price} ar={arFromEur(g0.price)} /><span className="btn p">{g0.price === 0 ? sh.freeCta : V.banner.cta}<Icon id="ar" /></span></div></div>
          </MagicCard>
        </div></section>
        {shelf('formations', sh.formationsLabel, sh.formationsSub, 'formation')}
        {shelf('guides', sh.guidesLabel, '', 'guide')}
        {shelf('automatisations', sh.templatesLabel, sh.templatesSub, 'template')}
      </Shelves>
      <section className="sec t0"><div className="w"><Label>{sh.howLabel}</Label><Title>{sh.howTitle}</Title><LocList l={l} items={sh.how} /><p className="mt-7"><ArrowLink href={href(l, '/paiement/')}>{t.common.pay}</ArrowLink></p></div></section>
      <Faq l={l} label={t.common.faqLabel} title={sh.label} items={sh.faq} />
      <EndCta l={l} title={t.home.endTitle} text={t.home.endText} actions={<Button href={href(l, '/contact/')}>{t.nav.cta}</Button>} big={sh.label} />
    </Shell>
  );
}

// ---------- Product pages ----------

const Seller = ({ sh }) => <div className="seller"><img src="/assets/dylan-avatar-work.webp" alt="" width="64" height="64" loading="lazy" /><div><b>{sh.sellerTitle}</b><p>{sh.sellerText}</p></div></div>;

function Related({ l, t, cat, slug }) {
  return (
    <section className="sec t0"><div className="w"><Label>{t.shop.related}</Label>
      <div className="cards">{products(t, cat).filter(p => p.slug !== slug).slice(0, 3).map(p => <ProductCard key={p.slug} l={l} t={t} p={p} />)}</div>
    </div></section>
  );
}

const ProductTitle = ({ children }) => <h1 data-split className="mt-11 text-[clamp(38px,4.6vw,68px)]">{children}</h1>;

/** Page frame shared by the three kinds of product. */
function ProductPage({ l, t, path, shelf, shelfLabel, jsonld, buy, children, after }) {
  const sh = t.shop;
  return (
    <Shell l={l} path={path} nav="boutique" jsonld={jsonld}>
      <section className="ph"><Deco glows="a" /><div className="w prod">
        <div>
          <Crumbs items={[[t.common.home, href(l, '/')], [sh.label, href(l, `/boutique/#${shelf}`)], [shelfLabel]]} />
          {children}
          <Seller sh={sh} />
        </div>
        <BuyBox l={l} label={sh.buyCta} action={href(l, '/commande/')} {...buy} />
      </div></section>
      {after}
    </Shell>
  );
}

const option = (l, o) => ({ ...o, eurText: eur(l, o.eur), arText: ar(o.ar), wasText: o.was ? eur(l, o.was) : '' });
const productLd = (l, name, description, path, offers) => ({ '@type': 'Product', name, description, image: `${SITE}assets/og-${path.split('/')[2]}.jpg`, url: pageUrl(l, path), brand: { '@type': 'Brand', name: 'Dylan Rakotonarivo' }, offers: offers.map(o => ({ '@type': 'Offer', name: o.name, price: o.eur, priceCurrency: 'EUR', availability: 'https://schema.org/InStock', seller: sellerRef })) });

const guideOptions = (t, g) => [{ id: `guide:${g.slug}:0`, name: t.shop.guideKind, text: fill(t.shop.pagesLabel, { n: g.pages }), eur: g.price, was: g.was, ar: arFromEur(g.price), cta: g.price === 0 ? t.shop.freeCta : t.shop.buyCta, note: g.price === 0 ? t.shop.freeDelivery : undefined }];

function GuidePage({ l, slug }) {
  const { t, cat } = load(l);
  const sh = t.shop, g = GUIDES.find(x => x.slug === slug), G = sh.guides[slug], path = `/boutique/${slug}/`, opts = guideOptions(t, g);
  return (
    <ProductPage l={l} t={t} path={path} shelf="guides" shelfLabel={sh.guidesLabel}
      jsonld={[breadcrumbs(l, t, [sh.label, '/boutique/'], [G.short, path]), productLd(l, G.name, G.description, path, opts)]}
      buy={{ options: opts.map(o => option(l, o)), lines: [g.price === 0 ? sh.freeDelivery : sh.delivery, fill(sh.pagesLabel, { n: g.pages }) + ' · PDF'], fine: g.price === 0 ? sh.freeFine : `${t.common.payLine} ${t.common.refundLine}` }}
      after={<><Faq l={l} label={t.common.faqLabel} title={G.short} items={G.faq.concat(sh.faq.slice(0, 2))} /><Related l={l} t={t} cat={cat} slug={slug} /></>}>
      <Cover kicker={`${sh.guideKind} · ${fill(sh.pagesLabel, { n: g.pages })}`} title={G.name} glow={g.glow} img={g.cover} />
      <ProductTitle>{G.name}</ProductTitle><p className="sub mt-[22px]">{G.description}</p>
      <Prose className="mt-12"><h2>{sh.resultLabel}</h2><p>{G.result}</p><h2>{sh.partsLabel}</h2></Prose>
      <Inside items={G.parts} />
      <Prose><h2>{t.common.who}</h2><p>{G.who}</p></Prose>
    </ProductPage>
  );
}

const templateOptions = (t, x) => [
  { id: `template:${x.slug}:0`, name: t.shop.diy, text: t.shop.diyText, eur: x.price[0], ar: arFromEur(x.price[0]), cta: t.shop.buyCta, note: t.shop.delivery },
  { id: `template:${x.slug}:1`, name: t.shop.turnkey, text: t.shop.turnkeyText, eur: x.price[1], ar: arFromEur(x.price[1]), cta: t.shop.orderCta, note: t.shop.turnkeyDelivery },
];

function TemplatePage({ l, slug }) {
  const { t, cat } = load(l);
  const sh = t.shop, x = TEMPLATES.find(x => x.slug === slug), c = cat.find(c => c.slug === slug), path = `/boutique/${slug}/`, opts = templateOptions(t, x);
  const key = 'text-[15px] font-mono tracking-[.06em] uppercase';
  return (
    <ProductPage l={l} t={t} path={path} shelf="automatisations" shelfLabel={sh.templatesLabel}
      jsonld={[breadcrumbs(l, t, [sh.label, '/boutique/'], [c.short, path]), productLd(l, c.name, c.result, path, opts)]}
      buy={{ options: opts.map(o => option(l, o)), lines: [sh.diyText, sh.delivery], fine: `${t.common.payLine} ${t.common.refundLine}` }}
      after={<><Faq l={l} label={t.common.faqLabel} title={c.short} items={c.faq} /><Related l={l} t={t} cat={cat} slug={slug} /></>}>
      <Cover kicker={sh.templateKind} title={c.short} glow={x.glow} shot={x.shot} large />
      <ProductTitle>{c.name}</ProductTitle>
      <LocList l={l} className="mt-10" items={[{ k: sh.problemLabel, keyClass: `${key} text-ink-3`, title: c.problem }, { k: sh.resultLabel, keyClass: `${key} text-teal-d`, title: c.result, text: c.detail }]} />
      <Prose className="mt-14"><h2>{sh.flowLabel}</h2></Prose><Inside items={c.flow.map(f => [f])} />
      <Prose className="mt-12"><h2>{sh.toolsLabel}</h2></Prose><Tags items={c.tools} className="mt-4" />
      <Prose className="mt-10"><h2>{t.common.who}</h2><p>{c.who}</p><h3>{sh.needsLabel}</h3><p>{c.needs} {sh.hostingNote}</p>{c.extras.length > 0 && <><h3>{sh.extrasLabel}</h3><p>{c.extras.join(' · ')}</p></>}</Prose>
    </ProductPage>
  );
}

const formationOptions = (t, f) => FORMATION_PACKS.map((a, i) => ({ id: `formation:${f.slug}:${i}`, name: t.formations.packs[i][0], text: `${t.formations.packs[i][1]} · ${t.formations.packs[i][2][1]}`, eur: eurFromAr(a), ar: a, cta: t.formations.packCta[i], note: t.common.perPerson }));

function FormationPage({ l, slug }) {
  const { t, cat } = load(l);
  const sh = t.shop, fo = t.formations, f = FORMATIONS.find(x => x.slug === slug), F = fo.items[slug], path = `/boutique/${slug}/`, opts = formationOptions(t, f);
  const jsonld = [breadcrumbs(l, t, [sh.label, '/boutique/'], [F.name, path]), { '@type': 'Course', name: F.name, description: F.promise, image: `${SITE}assets/og-${slug}.jpg`, provider: sellerRef, inLanguage: l, offers: opts.map(o => ({ '@type': 'Offer', name: o.name, price: o.ar, priceCurrency: 'MGA', category: 'Paid', seller: sellerRef })) }];
  return (
    <ProductPage l={l} t={t} path={path} shelf="formations" shelfLabel={sh.formationsLabel} jsonld={jsonld}
      buy={{ options: opts.map(o => option(l, o)), lines: [fo.packs[0][2][2], fo.packs[1][2][2]], fine: `${fo.packs[0][2][0]}. ${t.common.payLine}` }}
      after={<><Faq l={l} label={t.common.faqLabel} title={F.name} items={fo.faq} /><Related l={l} t={t} cat={cat} slug={slug} /></>}>
      <Cover kicker={`${sh.formationKind} · ${fill(fo.hours, { n: f.hours })}`} title={F.name} glow={f.glow} img={`/assets/cover-${slug}.webp`} />
      <ProductTitle>{F.name}</ProductTitle><p className="sub mt-[22px]">{F.promise}</p>
      <Prose className="mt-12"><h2>{fo.outcomesLabel}</h2></Prose><div className="plan pt-5 px-0 pb-0"><CheckList items={F.outcomes} l={l} /></div>
      <Prose className="mt-12"><h2>{fo.modulesLabel}</h2></Prose><Inside items={F.modules.map(m => [m])} />
      <LocList l={l} items={[{ k: fill(fo.hours, { n: f.hours }), title: fo.resultLabel, text: F.result }, { k: 'PDF', title: fo.supportLabel, text: fo.support }, { k: '5–12', title: fo.formatLabel, text: `${fo.format}. ${fo.groupNote}` }]} />
      <Prose className="mt-12"><h2>{t.common.who}</h2><p>{F.who}</p></Prose>
    </ProductPage>
  );
}

// ---------- Routing by slug ----------

const KINDS = [
  ...GUIDES.map(g => [g.slug, 'guide']),
  ...TEMPLATES.map(x => [x.slug, 'template']),
  ...FORMATIONS.map(f => [f.slug, 'formation']),
];
const kindOf = slug => KINDS.find(([s]) => s === slug)?.[1];

export const productSlugs = () => KINDS.map(([slug]) => ({ slug }));

export function productMeta(l, slug) {
  const { t, cat } = load(l), sh = t.shop, path = `/boutique/${slug}/`, og = `og-${slug}.jpg`;
  switch (kindOf(slug)) {
    case 'guide': { const G = sh.guides[slug]; return metadata(l, path, { title: G.name, description: G.description, og }); }
    case 'template': { const c = cat.find(c => c.slug === slug); return metadata(l, path, { title: c.name, description: `${c.problem} ${c.result}`, og }); }
    default: { const F = t.formations.items[slug]; return metadata(l, path, { title: F.name, description: `${F.promise} ${t.common.from} ${ar(FORMATION_PACKS[0])} ${t.common.perPerson}.`, og }); }
  }
}

export function ProductRoute({ l, slug }) {
  const Page = { guide: GuidePage, template: TemplatePage, formation: FormationPage }[kindOf(slug)];
  return <Page l={l} slug={slug} />;
}
