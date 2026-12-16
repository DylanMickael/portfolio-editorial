// About, contact, checkout, payment, questions, legal pages and the 404.
import Shell from '@/components/shell/Shell';
import Checkout from '@/components/forms/Checkout';
import QuoteForm from '@/components/forms/QuoteForm';
import { Button, Deco, EndCta, Label, LocList, PageHead, Prose, Title } from '@/components/ui/blocks';
import { Icon } from '@/components/ui/icons';
import { Rich } from '@/components/ui/text';
import Faq from '@/components/ui/Faq';
import { Carousel, CopyButton } from '@/components/ui/interactive';
import { TimelineRows } from './Services';
import { SITE, CONTACT, catalogItems } from '@/content/data.mjs';
import { ar, eur, href, labelled, load, whatsapp } from '@/lib/i18n';
import { breadcrumbs, metadata, person } from '@/lib/seo';

const crumbs = (l, t, label) => [[t.common.home, href(l, '/')], [label]];

// ---------- About ----------
const AWARD_PHOTOS = [null, 'cyber.webp', 'hajaina.webp', 'slam.webp', null, null, 'facebook-0.webp', 'gameload.webp'];
const EVENTS = [['cyber.webp', 555, 695], ['slam.webp', 542, 720], ['facebook-0.webp', 960, 685], ['voice.webp', 590, 393], ['gameload.webp', 600, 800], ['soutenance-jury-carre.webp', 1280, 1280]];

export const aboutMeta = l => { const { t } = load(l); return metadata(l, '/a-propos/', { title: t.about.title, description: t.about.desc }); };

export function About({ l }) {
  const { t } = load(l);
  const A = t.about, H = t.home;
  return (
    <Shell l={l} path="/a-propos/" nav="a-propos" jsonld={[person(t), breadcrumbs(l, t, [A.label, '/a-propos/']), { '@type': 'ProfilePage', mainEntity: { '@id': SITE + '#dylan' } }]}>
      <PageHead l={l} crumbs={crumbs(l, t, A.label)} label={A.label} title={A.title} sub={A.sub} />
      <section className="sec t0"><div className="w">
        <div className="hg items-center">
          <div className="frame"><img src="/assets/soutenance-jury-carre.webp" width="1280" height="1280" alt={A.photoAlt} /></div>
          <div className="mf"><p data-scrub className="mt-0 text-[clamp(24px,2.6vw,38px)]">{A.story}</p></div>
        </div>
        <LocList l={l} items={H.facts} />
      </div></section>
      <section className="sec t0"><div className="w day py-0 px-(--pad)"><div className="fq g2">
        <div><Label>{A.xpLabel}</Label><Title><Rich text={A.xpTitle} l={l} /></Title></div>
        <TimelineRows rows={A.xp} tagClass="" l={l} />
      </div></div></section>
      <section className="sec t0"><div className="w">
        <Label>{A.awardsLabel}</Label><Title className="mt-[18px] max-w-[18ch]"><Rich text={A.awardsTitle} l={l} /></Title>
        <div className="aw">
          {A.awards.map(([name, text, tag], i) => (
            <article key={name}>
              {AWARD_PHOTOS[i] ? <img src={`/assets/${AWARD_PHOTOS[i]}`} alt={name} loading="lazy" width="600" height="450" /> : <div className="ph0" aria-hidden="true" />}
              <div className="t"><span className="tag">{tag}</span><h3>{name}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
        <p className="note">{A.awardsNote}</p>
      </div></section>
      <section className="sec t0"><div className="w">
        <Label>{H.meLabel}</Label>
        <Carousel id="events" label={H.meLabel} prev={H.prev} next={H.next} items={EVENTS.map(([f, w, h], i) => ({ img: `/assets/${f}`, w, h, cap: H.events[i] }))} />
      </div></section>
      <EndCta l={l} title={A.endTitle} text={A.endText} actions={<Button href={href(l, '/contact/')}>{t.nav.cta}</Button>} big="Dylan" />
    </Shell>
  );
}

// ---------- Contact ----------
export const contactMeta = l => { const { t } = load(l); return metadata(l, '/contact/', { title: t.contact.title, description: t.contact.desc }); };

export function Contact({ l }) {
  const { t } = load(l);
  const C = t.contact;
  return (
    <Shell l={l} path="/contact/" nav="contact" jsonld={[person(t), breadcrumbs(l, t, [C.label, '/contact/']), { '@type': 'ContactPage' }]}>
      <PageHead l={l} crumbs={crumbs(l, t, C.label)} label={C.label} title={C.title} sub={C.sub} />
      <section className="sec t0"><div className="w co">
        <QuoteForm l={l} C={C} js={t.js} done={{ title: t.js.sentTitle, text: t.js.sentText }} contactEmail="contact@dylanrakotonarivo.com" />
        <aside className="sumc"><h3>{C.sideTitle}</h3>
          <div className="row"><div className="tx"><span>{C.emailLabel}</span><b>{CONTACT.email}</b></div><CopyButton value={CONTACT.email} done={t.js.copied}><Icon id="cp" />{C.copy}</CopyButton></div>
          <div className="row"><div className="tx"><span>{C.waLabel}</span><b>{CONTACT.orangeIntl}</b></div><a className="copy" href={whatsapp(CONTACT.whatsapp)} rel="noopener" target="_blank"><Icon id="wa" />{C.waText}</a></div>
          <p className="fine text-[13.5px] text-ink-3">{C.hours}</p>
          <div><span className="lab">{C.nextLabel}</span>
            <div className="tl mt-3">{C.next.map(([n, x, s]) => <div key={n} className="r grid-cols-[40px_minmax(0,1fr)] py-3.5 px-0"><span className="h">{n}</span><span className="x text-[15.5px]">{x}<small>{s}</small></span></div>)}</div>
          </div>
        </aside>
      </div></section>
    </Shell>
  );
}

// ---------- Checkout ----------
export const checkoutMeta = l => { const { t } = load(l); return metadata(l, '/commande/', { title: t.checkout.title, description: t.checkout.desc, noindex: true }); };

export function CheckoutPage({ l }) {
  const { t, cat } = load(l);
  const sh = t.shop, fo = t.formations;
  const items = catalogItems().map(i => {
    const name = i.kind === 'guide' ? sh.guides[i.slug].name : i.kind === 'template' ? cat.find(c => c.slug === i.slug).short : fo.items[i.slug].name;
    const option = i.kind === 'guide' ? sh.guideKind : i.kind === 'template' ? [sh.diy, sh.turnkey][i.option] : fo.packs[i.option][0];
    return { ...i, name, option, href: href(l, `/boutique/${i.slug}/`), eurTxt: eur(l, i.eur), arTxt: ar(i.ar), digital: i.payNow };
  });
  return (
    <Shell l={l} path="/commande/" nav="boutique">
      <Checkout l={l} K={t.checkout} js={t.js} items={items} contact={CONTACT} payee={t.checkout.payee}
        shop={{ href: href(l, '/boutique/'), label: sh.label, pay: href(l, '/paiement/'), payLabel: t.common.pay }} />
    </Shell>
  );
}

// ---------- Payment ----------
export const paymentMeta = l => { const { t } = load(l); return metadata(l, '/paiement/', { title: t.payment.title, description: t.payment.desc }); };

function PayRow({ title, text, number, copied }) {
  return <div className="row"><div className="tx"><b>{title}</b><span>{text}</span></div>{number && <CopyButton value={number} done={copied}><Icon id="cp" />{number}</CopyButton>}</div>;
}

export function Payment({ l }) {
  const { t } = load(l);
  const Y = t.payment, K = t.checkout, sh = t.shop, c = t.js.copied;
  return (
    <Shell l={l} path="/paiement/" nav="boutique" jsonld={[breadcrumbs(l, t, [Y.label, '/paiement/'])]}>
      <PageHead l={l} crumbs={crumbs(l, t, Y.label)} label={Y.label} title={Y.title} sub={Y.sub} actions={<Button href={whatsapp(CONTACT.whatsapp)} external><Icon id="wa" />{K.proofCta}</Button>} />
      <section className="sec t0"><div className="w"><Label>{Y.stepsLabel}</Label><Title><Rich text={Y.stepsTitle} l={l} /></Title><LocList l={l} items={Y.steps} /></div></section>
      <section className="sec t0"><div className="w">
        <div className="ctl-g pay mt-0">
          <div>
            <div className="col-h"><h3>{Y.mgTitle}</h3><span>{Y.mgMeta}</span></div>
            <PayRow title={Y.rows.mvola} text={K.howMvola} number={CONTACT.mvola} copied={c} />
            <PayRow title={Y.rows.orange} text={K.howOrange} number={CONTACT.orange} copied={c} />
            <p className="note">{Y.notAccepted}</p>
          </div>
          <div>
            <div className="col-h"><h3>{Y.abroadTitle}</h3><span>{Y.abroadMeta}</span></div>
            <PayRow title={Y.rows.taptap} text={Y.rows.taptapText} number={CONTACT.mvolaIntl} copied={c} />
            <PayRow title={Y.rows.taptap} text={Y.rows.taptapText} number={CONTACT.orangeIntl} copied={c} />
            <PayRow title={Y.rows.bank} text={Y.rows.bankText} />
          </div>
        </div>
        <p className="note">{`${K.safety} ${labelled(l, K.nameLabel, K.payee)}.`}</p>
      </div></section>
      <Faq l={l} label={t.common.faqLabel} title={Y.label} items={Y.faq} />
      <EndCta l={l} title={sh.title} text={sh.sub} actions={<Button href={href(l, '/boutique/')}>{sh.label}</Button>} big="MVola" />
    </Shell>
  );
}

// ---------- Questions ----------
const faqGroups = t => [t.generalFaq, t.shop.faq, t.payment.faq, t.formations.faq];
export const questionsMeta = l => { const { t } = load(l); return metadata(l, '/questions/', { title: t.questions.title, description: t.questions.desc }); };

export function Questions({ l }) {
  const { t } = load(l);
  const Q = t.questions, groups = faqGroups(t);
  const faqLd = { '@type': 'FAQPage', mainEntity: groups.flat().map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/\*\*|\[|\]\([^)]*\)/g, '') } })) };
  return (
    <Shell l={l} path="/questions/" jsonld={[breadcrumbs(l, t, [Q.label, '/questions/']), faqLd]}>
      <PageHead l={l} crumbs={crumbs(l, t, Q.label)} label={Q.label} title={Q.title} sub={Q.sub} />
      {groups.map((g, i) => <Faq key={i} l={l} id={`q${i}`} label={Q.label} title={Q.groups[i]} items={g} />)}
      <EndCta l={l} title={t.home.endTitle} text={t.home.endText} actions={<Button href={href(l, '/contact/')}>{t.nav.cta}</Button>} big="?" />
    </Shell>
  );
}

// ---------- Legal ----------
export const LEGAL = { 'mentions-legales': 'mentions', cgv: 'cgv', confidentialite: 'privacy', accessibilite: 'accessibility' };
export const legalSlugs = () => Object.keys(LEGAL).map(page => ({ page }));
export function legalMeta(l, page) { const { t } = load(l), L = t.legal[LEGAL[page]]; return metadata(l, `/${page}/`, { title: L.title, description: L.desc }); }

export function Legal({ l, page }) {
  const { t } = load(l);
  const L = t.legal[LEGAL[page]], path = `/${page}/`;
  return (
    <Shell l={l} path={path} jsonld={[breadcrumbs(l, t, [L.title, path])]}>
      <PageHead l={l} crumbs={crumbs(l, t, L.title)} title={L.title} sub={t.legal.updated} />
      <section className="sec t0"><div className="w"><Prose>
        {L.sections.map(([h, paras, id]) => [<h2 key={h} id={id}>{h}</h2>, ...paras.map((p, k) => <p key={`${h}${k}`}><Rich text={p} l={l} /></p>)])}
      </Prose></div></section>
    </Shell>
  );
}

// ---------- 404 ----------
export const notFoundMeta = l => { const { t } = load(l); return metadata(l, '/404.html', { title: t.notFound.title, description: t.notFound.text, noindex: true }); };

export function NotFound({ l }) {
  const { t } = load(l);
  const N = t.notFound;
  return (
    <Shell l={l} path="/404.html">
      <section className="ph nf"><Deco glows="a" /><div className="w">
        <div className="big" aria-hidden="true">404</div>
        <h1 className="text-[clamp(38px,5vw,72px)] mt-3">{N.title}</h1>
        <p className="sub mt-5">{N.text}</p>
        <div className="cta"><Button href={href(l, '/')}>{N.home}</Button></div>
        <p className="note mt-10">{N.links}</p>
        <div className="tags mt-3">{t.nav.items.map(([, label, p]) => <a key={p} className="tag" href={href(l, p)}>{label}</a>)}<a className="tag" href={href(l, '/contact/')}>{t.nav.cta}</a></div>
      </div></section>
    </Shell>
  );
}
