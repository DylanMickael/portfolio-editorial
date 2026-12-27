// Services hub and one page per service.
import Shell from '@/components/shell/Shell';
import { Button, Card, EndCta, Inside, Label, LocList, Mockup, PageHead, Pilot, Plans, Title } from '@/components/ui/blocks';
import { Rich } from '@/components/ui/text';
import Faq from '@/components/ui/Faq';
import { SITE, SERVICES, WORKS, eurFromAr } from '@/content/data.mjs';
import { ar, eur, href, load } from '@/lib/i18n';
import { AREA, breadcrumbs, metadata, sellerRef } from '@/lib/seo';

/** Timeline rows: time, step with detail, and a tag. */
export const TimelineRows = ({ rows, tagClass = 'g', l }) => (
  <div className="tl">
    {rows.map(([h, x, small, d]) => <div key={h + x} className="r"><span className="h"><Rich text={h} l={l} /></span><span className="x">{x}<small>{small}</small></span><span className={tagClass ? `d ${tagClass}` : 'd'}>{d}</span></div>)}
  </div>
);

function Method({ t, l }) {
  const m = t.method;
  return (
    <section className="sec t0" id="methode"><div className="w day py-0 px-(--pad)"><div className="w g2 p-0">
      <div><Label>{m.label}</Label><Title><Rich text={m.title} l={l} /></Title><p className="mt-5">{m.sub}</p></div>
      <TimelineRows rows={m.steps} l={l} />
    </div></div></section>
  );
}

export const servicesMeta = l => { const { t } = load(l); return metadata(l, '/services/', { title: t.services.hubTitle, description: t.services.hubDesc }); };

export function ServicesHub({ l }) {
  const { t } = load(l);
  const sv = t.services;
  return (
    <Shell l={l} path="/services/" nav="services" jsonld={[breadcrumbs(l, t, [sv.hubLabel, '/services/'])]}>
      <PageHead l={l} crumbs={[[t.common.home, href(l, '/')], [sv.hubLabel]]} label={sv.hubLabel} title={sv.hubTitle} sub={sv.hubSub} actions={<Button href={href(l, '/contact/')}>{t.common.quote}</Button>} />
      <section className="sec t0"><div className="w">
        <Label>{sv.hubListLabel}</Label>
        <LocList l={l} items={SERVICES.map(s => ({ href: href(l, `/services/${s.slug}/`), k: eur(l, eurFromAr(s.packs[0])), small: t.common.from.toLowerCase(), ar: ar(s.packs[0]), title: sv.items[s.slug].name, text: `${sv.items[s.slug].promise} ${sv.items[s.slug].lead}` }))} />
        <Pilot action={<Button href={href(l, '/boutique/')}>{sv.shopRow.cta}</Button>}><h3>{sv.shopRow.title}</h3><p>{sv.shopRow.text}</p></Pilot>
        <p className="note">{t.common.taxNote}</p>
      </div></section>
      <Method t={t} l={l} />
      <Faq l={l} label={t.common.faqLabel} title={t.questions.groups[0]} items={t.generalFaq} />
      <EndCta l={l} title={t.home.endTitle} text={t.home.endText} actions={<Button href={href(l, '/contact/')}>{t.common.quote}</Button>} big={sv.hubLabel} />
    </Shell>
  );
}

const service = slug => SERVICES.find(s => s.slug === slug);

export function serviceMeta(l, slug) {
  const { t } = load(l), it = t.services.items[slug];
  return metadata(l, `/services/${slug}/`, { title: `${it.name} · ${it.promise}`, description: it.desc });
}

export function ServicePage({ l, slug }) {
  const { t } = load(l);
  const sv = t.services, wk = t.works, s = service(slug), it = sv.items[slug], path = `/services/${slug}/`;
  const packs = it.packs.map(([name, who, items], i) => ({ name, who, priceLabel: t.common.from, price: eur(l, eurFromAr(s.packs[i])), unit: '', alt: ar(s.packs[i]), items, rec: i === 1 ? sv.recommended : '', cta: sv.choose, href: href(l, `/contact/?service=${s.key}&pack=${i}`) }));
  const shown = WORKS.find(x => x.slug === s.works[0]);
  // Pack prices are starting prices (« dès »): a minimum, the firm price comes with the quote.
  const jsonld = [breadcrumbs(l, t, [sv.hubLabel, '/services/'], [it.name, path]), { '@type': 'Service', name: it.name, description: it.lead, provider: sellerRef, areaServed: AREA, offers: s.packs.map((p, i) => ({ '@type': 'Offer', name: it.packs[i][0], priceSpecification: { '@type': 'PriceSpecification', minPrice: p, priceCurrency: 'MGA' }, seller: sellerRef })) }];
  const quote = href(l, `/contact/?service=${s.key}`);
  return (
    <Shell l={l} path={path} nav="services" jsonld={jsonld}>
      <PageHead l={l} crumbs={[[t.common.home, href(l, '/')], [sv.hubLabel, href(l, '/services/')], [it.name]]} label={it.name} title={it.promise} sub={it.lead}
        actions={<><Button href={quote}>{t.common.quote}</Button><Button href="#formules" kind="s">{sv.packsLabel}</Button></>} />
      <section className="sec t0"><div className="w"><Mockup img={s.img} mobile={shown.mobile} url={s.works[0] === 'ades' ? '' : shown.url} lazy={false} /></div></section>
      <section className="sec t0"><div className="w">
        <Label>{sv.recognise}</Label>
        <div className="pains">{it.pains.map(([h, p], i) => <article key={h}><span className="n">{String(i + 1).padStart(2, '0')}</span><h3>{h}</h3><p>{p}</p></article>)}</div>
      </div></section>
      <section className="sec t0"><div className="w fq"><div><Label>{sv.receive}</Label><Title>{it.name}</Title></div><Inside items={it.gets} /></div></section>
      <section className="sec t0" id="formules"><div className="w"><Label>{sv.packsLabel}</Label><Title><Rich text={sv.packsTitle} l={l} /></Title><Plans list={packs} l={l} /><p className="note">{t.common.taxNote}</p></div></section>
      <section className="sec t0"><div className="w">
        <Label>{sv.worksLabel}</Label>
        <div className="cards two">
          {s.works.map(w => { const W = WORKS.find(x => x.slug === w); return <Card key={w} href={href(l, `/realisations/${w}/`)} img={W.img.replace('.webp', '-720.webp').replace('dylan-at-work-720', 'dylan-at-work')} alt={wk.items[w].alt} title={wk.items[w].name} text={wk.items[w].sector} />; })}
        </div>
      </div></section>
      <Method t={t} l={l} />
      <Faq l={l} label={t.common.faqLabel} title={it.name} items={it.faq.concat(t.generalFaq.slice(0, 2))} />
      <EndCta l={l} title={t.home.endTitle} text={t.home.endText} actions={<Button href={quote}>{t.common.quote}</Button>} big={it.name.split(' ')[0]} />
    </Shell>
  );
}

export const serviceSlugs = () => SERVICES.map(s => ({ slug: s.slug }));
