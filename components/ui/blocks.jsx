// Building blocks shared by every page (Lemuria landing components, orange accent).
import { Icon } from './icons';
import { Rich } from './text';
import { ar, eur } from '@/lib/format';
import { cx } from '@/lib/cx';

export const Label = ({ children }) => <span className="lab">{children}</span>;

/** Primary (p), secondary (s, with arrow) or accent (a) button link. */
export const Button = ({ href, kind = 'p', children, external, className }) => (
  <a className={cx('btn', kind, className)} href={href} {...(external ? { rel: 'noopener', target: '_blank' } : {})}>
    {children}{kind === 's' && <Icon id="ar" />}
  </a>
);

export const ArrowLink = ({ href, children }) => <a className="lnk" href={href}>{children}<Icon id="ar" /></a>;

/** Background decoration: soft glows and the dot grid. */
export const Deco = ({ glows = 'ab' }) => <>{[...glows].map(g => <div key={g} className={`glow ${g}`} />)}<div className="dots" /></>;

/** Section title, split into lines by the motion layer. */
export const Title = ({ children, className = 'mt-[18px]' }) => <h2 data-split className={className}>{children}</h2>;

export const CheckList = ({ items, l }) => <ul>{items.map(x => <li key={x}><Icon id="ck" /><span><Rich text={x} l={l} /></span></li>)}</ul>;

/** Breadcrumbs from [label, href] pairs; the last one is the current page. */
export const Crumbs = ({ items, up = true }) => (
  <ol className="crumbs" {...(up ? { 'data-up': '' } : {})}>
    {items.map(([label, to]) => to ? <li key={label}><a href={to}>{label}</a></li> : <li key={label} aria-current="page">{label}</li>)}
  </ol>
);

/** Price in euros, ariary underneath in small type. */
/** Crossed-out former price of a promotion. */
export const Was = ({ children }) => <s className="was">{children}</s>;
export const Money = ({ l, eur: e, ar: a, pre, was }) => <span className="mo">{pre && <i>{pre}</i>}<b>{was && <Was>{eur(l, was)}</Was>}{eur(l, e)}</b><small>{ar(a)}</small></span>;

/** Header of inner pages: crumbs, eyebrow, title, intro and actions. */
export function PageHead({ l, crumbs = [], label, title, sub, actions, aside }) {
  return (
    <section className="ph"><Deco glows="a" />
      <div className="w"><div className="hg">
        <div>
          {crumbs.length > 0 && <Crumbs items={crumbs} />}
          {label && <div data-up><Label>{label}</Label></div>}
          <h1 data-split className="mt-[22px]"><Rich text={title} l={l} /></h1>
        </div>
        <div>
          {sub && <p className="sub" data-up><Rich text={sub} l={l} /></p>}
          {actions && <div className="cta" data-up>{actions}</div>}
          {aside}
        </div>
      </div></div>
    </section>
  );
}

/** Editorial list: big key, title and text, each row optionally a link. */
export function LocList({ items, l, className }) {
  return (
    <div className={cx('loc', className)}>
      {items.map((it, i) => {
        const Row = it.href ? 'a' : 'div';
        return (
          <Row key={i} className="it" {...(it.href ? { href: it.href } : {})}>
            <div className={cx('k', it.keyClass)}>{it.k}{it.small && <small>{it.small}</small>}{it.ar && <small className="ka">{it.ar}</small>}</div>
            <h3>{it.title}</h3>
            <p>{it.text && <Rich text={it.text} l={l} />}</p>
          </Row>
        );
      })}
    </div>
  );
}

/** Pricing plans; the recommended one gets a tag and the primary button. */
export function Plans({ list, l }) {
  return (
    <div className="pr">
      {list.map(p => (
        <article key={p.name} className={cx('plan', p.rec && 'rec')}>
          {p.rec && <span className="tg">{p.rec}</span>}
          <h3>{p.name}</h3>
          {p.who && <p className="who2">{p.who}</p>}
          <div className="pp">{p.priceLabel && <span>{p.priceLabel}</span>}<b>{p.price}<small>{p.unit}</small></b>{p.alt && <div className="mo"><Rich text={p.alt} l={l} /></div>}</div>
          {p.desc && <p className="d"><Rich text={p.desc} l={l} /></p>}
          <CheckList items={p.items} l={l} />
          <a className={`btn ${p.rec ? 'p' : 's'}`} href={p.href}>{p.cta}</a>
        </article>
      ))}
    </div>
  );
}

/** Wide call-out row: text on the left, one action on the right. */
export const Pilot = ({ children, action, className }) => <div className={cx('pilot', className)}><div>{children}</div>{action}</div>;

/** Big closing call with the giant word that rises on scroll. */
export function EndCta({ title, text, actions, big, l }) {
  return (
    <section className="end"><div className="dots" /><div className="glow" />
      <div className="w"><div><h2 data-split><Rich text={title} l={l} /></h2><p>{text}</p></div><div className="cta m-0">{actions}</div></div>
      <BigWord word={big} />
    </section>
  );
}

export const BigWord = ({ word }) => <div className="big" aria-hidden="true" id="big" style={{ '--n': [...String(word)].length }}>{word}</div>;

/** Two-door final call: a project (night) and the shop (surface). */
export function TwoDoors({ a, b, big }) {
  return (
    <section className="end end2"><div className="dots" /><div className="glow" />
      <div className="w"><div className="doors">
        <div className="door n"><h2 data-split>{a.title}</h2><p>{a.text}</p><div className="cta">{a.action}</div></div>
        <div className="door s"><h2>{b.title}</h2><p>{b.text}</p><div className="cta">{b.action}</div></div>
      </div></div>
      {big && <BigWord word={big} />}
    </section>
  );
}

/** Product cover in the night-pane style: a workflow screenshot, a PDF sheet or a plain title. */
export function Cover({ kicker, title, glow = '#ffb48c', img, shot, large }) {
  const kind = shot ? 'wf' : img ? 'pdf' : '';
  return (
    <div className={cx('cv', kind, large && 'card-cv rounded-[28px] aspect-[4/3]')} style={{ '--cv': glow }}>
      <div className="dots" /><div className="glow" /><span>{kicker}</span>
      {shot ? <img className="scr" src={shot} width="1200" height="750" alt="" loading="lazy" />
        : img ? <img className="sheet" src={img} width="600" height="849" alt="" loading="lazy" />
        : <b>{title}</b>}
    </div>
  );
}

export function Card({ href, img, alt = '', cover, title, text, price, tags = [] }) {
  return (
    <a className="card" href={href}>
      {img ? <div className="frame"><img loading="lazy" src={img} width="1440" height="900" alt={alt} /></div> : <Cover {...cover} />}
      <div className="meta"><h3>{title}</h3>{price && <span className="px">{price}</span>}</div>
      {text && <p>{text}</p>}
      {tags.length > 0 && <div className="tags">{tags.map(([x, c]) => <span key={x} className={cx('tag', c)}>{x}</span>)}</div>}
    </a>
  );
}

export const Tags = ({ items, className }) => <div className={cx('tags', className)}>{items.map(x => <span key={x} className="tag m">{x}</span>)}</div>;

/** Numbered list of steps or parts: bold title, optional detail. */
export const Inside = ({ items }) => <ol className="inside">{items.map(([b, s]) => <li key={b}><div><b>{b}</b>{s && <span>{s}</span>}</div></li>)}</ol>;

/** Heading and paragraphs in long-form text. */
export const Prose = ({ children, className }) => <div className={cx('prose', className)}>{children}</div>;

const StatusBar = () => (
  <span className="dev-sb"><b>9:41</b>
    <svg viewBox="0 0 48 12"><path d="M1 9h2v2H1zM5 7h2v4H5zM9 5h2v6H9zM13 3h2v8h-2z" fill="currentColor" /><path d="M22.5 4.2a6.6 6.6 0 0 1 8.8 0M24.3 6.4a4 4 0 0 1 5.2 0M26 8.6a1.4 1.4 0 0 1 1.8 0" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /><rect x="35.5" y="2.5" width="10" height="7" rx="2" fill="none" stroke="currentColor" /><rect x="37" y="4" width="7" height="4" rx="1" fill="currentColor" /></svg>
  </span>
);

const lazyProps = lazy => (lazy ? { loading: 'lazy' } : {});

/** A laptop and a phone drawn in CSS around real screenshots. */
export function Devices({ img, mobile, alt = '', lazy = true }) {
  return (
    <div className="dev">
      <div className="dev-l">
        <div className="dev-lid"><span className="dev-cam" /><img src={img} width="1440" height="900" alt={alt} {...lazyProps(lazy)} /></div>
        <div className="dev-base"><i /></div>
      </div>
      {mobile && <div className="dev-p"><div className="dev-ps"><StatusBar /><span className="dev-di" /><img src={mobile} width="585" height="1266" alt="" {...lazyProps(lazy)} /></div></div>}
    </div>
  );
}

/** Browser window with the phone beside it. */
export function Mockup({ img, mobile, url = '', alt = '', lazy = true }) {
  return (
    <div className="mock">
      <div className="mock-b">
        <div className="mock-bar"><i /><i /><i />{url && <span>{url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>}</div>
        <img src={img} width="1440" height="900" alt={alt} {...lazyProps(lazy)} />
      </div>
      {mobile && <div className="mock-p"><img src={mobile} width="585" height="1266" alt="" {...lazyProps(lazy)} /></div>}
    </div>
  );
}

/** Rows of a fact sheet: small key above, bold value. */
export const FactRows = ({ rows }) => rows.map(([k, v]) => <div key={k} className="row"><div className="tx"><span>{k}</span><b>{v}</b></div></div>);
