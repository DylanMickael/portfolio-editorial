// Works: list and one case study per project.
import Shell from '@/components/shell/Shell';
import { ArrowLink, Button, EndCta, FactRows, Label, Mockup, PageHead, Pilot, Tags } from '@/components/ui/blocks';
import { SITE, WORKS } from '@/content/data.mjs';
import { href, labelled, load } from '@/lib/i18n';
import { breadcrumbs, metadata, person } from '@/lib/seo';

export const worksMeta = l => { const { t } = load(l); return metadata(l, '/realisations/', { title: t.works.title, description: t.works.desc }); };

export function WorksHub({ l }) {
  const { t } = load(l);
  const wk = t.works;
  return (
    <Shell l={l} path="/realisations/" nav="realisations" jsonld={[person(t), breadcrumbs(l, t, [wk.label, '/realisations/'])]}>
      <PageHead l={l} crumbs={[[t.common.home, href(l, '/')], [wk.label]]} label={wk.label} title={wk.title} sub={wk.sub} />
      <section className="sec t0"><div className="w">
        {WORKS.map(w => {
          const it = wk.items[w.slug];
          return (
            <article key={w.slug} className="wrow">
              <Mockup img={w.img} mobile={w.mobile} url={w.url} alt={it.alt} />
              <div><Label>{it.sector}</Label><h3>{it.name}</h3><p>{it.answer.split('. ')[0]}.</p><Tags items={w.tools} /><div className="cta"><Button href={href(l, `/realisations/${w.slug}/`)}>{wk.read}</Button></div></div>
            </article>
          );
        })}
      </div></section>
      <EndCta l={l} title={t.home.endTitle} text={t.home.endText} actions={<Button href={href(l, '/contact/')}>{t.common.quote}</Button>} big={wk.label} />
    </Shell>
  );
}

export const workSlugs = () => WORKS.map(w => ({ slug: w.slug }));

export function workMeta(l, slug) {
  const { t } = load(l), it = t.works.items[slug], w = WORKS.find(x => x.slug === slug);
  return metadata(l, `/realisations/${slug}/`, { title: `${it.name} · ${it.sector}`, description: `${it.need} ${it.answer}`.slice(0, 300), og: w.og });
}

export function WorkPage({ l, slug }) {
  const { t } = load(l);
  const wk = t.works, i = WORKS.findIndex(x => x.slug === slug), w = WORKS[i], it = wk.items[slug], next = WORKS[(i + 1) % WORKS.length], path = `/realisations/${slug}/`;
  const facts = [[wk.clientLabel, it.client], [wk.roleLabel, it.role], ...(it.period ? [[wk.periodLabel, it.period]] : []), [wk.toolsLabel, w.tools.join(', ')]];
  const jsonld = [breadcrumbs(l, t, [wk.label, '/realisations/'], [it.name, path]), { '@type': 'CreativeWork', name: it.name, about: it.sector, creator: { '@id': SITE + '#dylan' }, ...(w.url ? { url: w.url } : {}) }];
  return (
    <Shell l={l} path={path} nav="realisations" jsonld={jsonld}>
      <PageHead l={l} crumbs={[[t.common.home, href(l, '/')], [wk.label, href(l, '/realisations/')], [it.name]]} label={it.sector} title={it.name} sub={it.answer}
        actions={w.url ? <Button href={w.url} external>{wk.visit}</Button> : null} />
      <section className="sec t0"><div className="w">
        <Mockup img={w.img} mobile={w.mobile} url={w.url} alt={it.alt} lazy={false} />
        {it.demo && <p className="note">{it.demo}</p>}
        <div className="story"><div><h3>{wk.needLabel}</h3><p>{it.need}</p></div><div><h3>{wk.answerLabel}</h3><p>{it.answer}</p></div></div>
      </div></section>
      <section className="sec t0"><div className="w"><div className="hg items-start">
        <div>
          <div className="ctl-g grid-cols-[1fr] mt-0"><div><FactRows rows={facts} /></div></div>
          <p className="mt-8"><ArrowLink href={href(l, `/services/${it.service}/`)}>{labelled(l, wk.serviceLabel, t.services.items[it.service].name)}</ArrowLink></p>
        </div>
        <div className="frame max-w-[360px] justify-self-end rounded-[32px]"><img loading="lazy" src={w.mobile} width="585" height="1266" alt={`${it.name}, ${wk.mobileAlt}`} /></div>
      </div></div></section>
      {w.long && <section className="sec t0"><div className="w"><div className="frame max-h-[80vh] overflow-auto" data-lenis-prevent tabIndex={0}><img loading="lazy" src={w.long} width="1200" height="2900" alt={it.alt} /></div></div></section>}
      {w.extra && <section className="sec t0"><div className="w"><div className="cards two">{w.extra.map(src => <div key={src} className="frame"><img loading="lazy" src={src} width="2160" height="1350" alt={it.alt} /></div>)}</div></div></section>}
      <section className="sec t0"><div className="w">
        <Pilot action={<Button href={href(l, `/realisations/${next.slug}/`)} kind="s">{wk.items[next.slug].name}</Button>}>
          <span className="lab">{wk.next}</span><h3 className="mt-2.5">{wk.items[next.slug].name}</h3><p>{wk.items[next.slug].sector}</p>
        </Pilot>
      </div></section>
      <EndCta l={l} title={t.home.endTitle} text={t.home.endText} actions={<Button href={href(l, '/contact/')}>{t.common.quote}</Button>} big={it.name.split(' ')[0]} />
    </Shell>
  );
}
