'use client';
// Small interactive pieces, each owning its own behaviour.
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Icon } from './icons';
import { Rich } from './text';
import { cx } from '@/lib/cx';
import { pauseScroll, resumeScroll, reducedMotion } from '@/lib/motion';
import { toast } from '@/lib/toast';

/** Questions where one answer is open at a time, opening and closing with a height animation. */
export function FaqList({ items, l }) {
  const list = useRef(null);
  const collapse = (d, done) => {
    const a = d.querySelector('.ans');
    gsap.to(a, { height: 0, duration: 0.35, ease: 'power2.inOut', onComplete: () => { d.open = false; a.style.height = ''; done?.(); } });
  };
  const toggle = e => {
    if (reducedMotion()) return;
    e.preventDefault();
    const d = e.currentTarget.parentElement;
    if (d.open) return collapse(d);
    for (const other of list.current.querySelectorAll('details[open]')) if (other !== d) collapse(other);
    d.open = true;
    gsap.from(d.querySelector('.ans'), { height: 0, duration: 0.45, ease: 'power3.out', clearProps: 'height' });
  };
  return (
    <div className="faqs" ref={list}>
      {items.map(([q, a], i) => (
        <details key={q} open={i === 0}>
          <summary onClick={toggle}>{q}<i><Icon id="pl" /></i></summary>
          <div className="ans"><p><Rich text={a} l={l} /></p></div>
        </details>
      ))}
    </div>
  );
}

/** Card whose border light follows the pointer. */
export function MagicCard({ href, className, children, ...rest }) {
  const Tag = href ? 'a' : 'div';
  const move = e => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return <Tag className={cx('mc', className)} {...(href ? { href } : {})} onPointerMove={move} {...rest}>{children}</Tag>;
}

/** Project dialog and the button that opens it; smooth scrolling pauses while it is open. */
export function DialogButton({ target, className, children }) {
  const open = () => { const d = document.getElementById(target); if (d?.showModal) { d.showModal(); pauseScroll(); } };
  return <button type="button" className={className} aria-haspopup="dialog" data-dlg={target} onClick={open}>{children}</button>;
}

export function Dialog({ id, label, closeLabel, className, children }) {
  const close = e => { if (e.target === e.currentTarget || e.target.closest('[data-close]')) e.currentTarget.close(); };
  return (
    <dialog className={className} id={id} aria-label={label} onClick={close} onClose={resumeScroll}>
      <div className="vd-in"><button type="button" className="ico vd-x" data-close aria-label={closeLabel}><Icon id="x" /></button>{children}</div>
    </dialog>
  );
}

/** Scroll-snap carousel with previous and next buttons. */
export function Carousel({ id, label, items, prev, next }) {
  const track = useRef(null);
  const go = dir => {
    const first = track.current.querySelector('.car-i');
    track.current.scrollBy({ left: dir * (first ? first.offsetWidth + 18 : 300), behavior: reducedMotion() ? 'auto' : 'smooth' });
  };
  return (
    <div className="car" id={id} role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="car-t" tabIndex={0} ref={track}>
        {items.map(it => <figure key={it.img} className="car-i"><img src={it.img} width={it.w} height={it.h} alt={it.cap} loading="lazy" /><figcaption>{it.cap}</figcaption></figure>)}
      </div>
      <div className="car-n">
        <button type="button" className="btn s ic" data-car="-1" aria-label={prev} onClick={() => go(-1)}><Icon id="ar" /></button>
        <button type="button" className="btn s ic" data-car="1" aria-label={next} onClick={() => go(1)}><Icon id="ar" /></button>
      </div>
    </div>
  );
}

/** Copies a value and confirms with a toast. */
export function CopyButton({ value, done, className = 'copy', children, ...rest }) {
  const [ok, setOk] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setOk(true); toast(done || 'OK'); setTimeout(() => setOk(false), 1600); }
    catch { toast(value); }
  };
  return <button className={cx(className, ok && 'ok')} type="button" data-copy={value} data-done={done} onClick={copy} {...rest}>{children}</button>;
}

/** Segmented control with a sliding thumb; the selected index drives sibling panels. */
export function Segmented({ tabs, value, onChange }) {
  const box = useRef(null), thumb = useRef(null);
  const place = () => {
    const b = box.current?.querySelectorAll('button')[value];
    if (!b) return;
    thumb.current.style.width = `${b.offsetWidth}px`;
    thumb.current.style.transform = `translateX(${b.offsetLeft - 4}px)`;
  };
  useLayoutEffect(place, [value]);
  useEffect(() => {
    addEventListener('resize', place);
    document.fonts?.ready.then(place);
    return () => removeEventListener('resize', place);
  });
  return (
    <div className="seg" role="tablist" id="seg" ref={box}>
      <span className="th" id="segth" ref={thumb} />
      {tabs.map((x, i) => <button key={x} role="tab" type="button" aria-selected={i === value} data-v={i} onClick={() => onChange(i)}>{x}</button>)}
    </div>
  );
}

/** Home "how it works": tabs and timelines whose line fills as the page scrolls. */
export function HowTimeline({ label, title, tabs, lists }) {
  const [tab, setTab] = useState(0);
  const panels = useRef(null);
  useEffect(() => {
    const still = reducedMotion();
    const update = () => {
      const mid = innerHeight * 0.62;
      for (const tl of panels.current.querySelectorAll('.vtl')) {
        if (tl.hidden) continue;
        const r = tl.getBoundingClientRect();
        tl.style.setProperty('--p', still ? 1 : Math.min(1, Math.max(0, (mid - r.top) / r.height)));
        for (const li of tl.querySelectorAll('li')) li.classList.toggle('on', still || li.getBoundingClientRect().top < mid);
      }
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update); };
  }, [tab]);
  return (
    <div className="w vt-g">
      <div className="vt-h">{label}{title}<Segmented tabs={tabs} value={tab} onChange={setTab} /></div>
      <div className="vt-r" ref={panels}>
        {lists.map((list, i) => (
          <ol key={i} className="vtl" data-day={i} hidden={i !== tab}>
            <span className="vtl-p" aria-hidden="true" />
            {list.map(([h, p, tag]) => <li key={h}><span className="vtl-d" aria-hidden="true" /><h3>{h}</h3><p>{p}</p>{tag && <span className="tag m">{tag}</span>}</li>)}
          </ol>
        ))}
      </div>
    </div>
  );
}

/** Home services: the framed screenshot follows the item in the middle of the screen. */
export function ServicesScroller({ doors }) {
  const [active, setActive] = useState(0);
  const list = useRef(null);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(+e.target.dataset.i); }), { rootMargin: '-45% 0px -45% 0px' });
    list.current.querySelectorAll('.vs-i').forEach(x => io.observe(x));
    return () => io.disconnect();
  }, []);
  return (
    <div className="vs-g">
      <ol className="vs-l" ref={list}>
        {doors.map((d, i) => (
          <li key={d.key} className={cx('vs-i', i === active && 'on')} data-i={i}>
            <img className="vs-m" src={d.img} width="1440" height="900" alt="" loading="lazy" />
            <span className="vs-p">{d.tag}</span><h3>{d.q}</h3><p>{d.a}</p>
            <ul>{d.gets.map(g => <li key={g}><Icon id="ck" />{g}</li>)}</ul>
            <div className="vs-f">{d.price}{d.more}</div>
          </li>
        ))}
      </ol>
      <div className="vs-v" aria-hidden="true"><div className="vs-s"><div className="vs-fr">
        <div className="vs-bar"><i /><i /><i /><span id="vsu">{doors[active].url}</span></div>
        <div className="vs-im">{doors.map((d, i) => <img key={d.key} src={d.img} data-u={d.url} width="1440" height="900" alt="" className={i === active ? 'on' : undefined} {...(i ? { loading: 'lazy' } : {})} />)}</div>
      </div></div></div>
    </div>
  );
}

/** Shop shelves: the filter in the page head shows one shelf or all of them. */
const ShelfContext = createContext({ shelf: '', setShelf: () => {} });

export function Shelves({ children }) {
  const [shelf, setShelf] = useState('');
  useEffect(() => { const h = location.hash.slice(1); if (['formations', 'guides', 'automatisations'].includes(h)) setShelf(h); }, []);
  useEffect(() => { ScrollTrigger.refresh(); }, [shelf]);
  return <ShelfContext.Provider value={{ shelf, setShelf }}>{children}</ShelfContext.Provider>;
}

export function ShelfFilter({ options }) {
  const { shelf, setShelf } = useContext(ShelfContext);
  return (
    <div className="pick mt-7" id="shelves" data-up>
      {options.map(([value, label]) => <button key={value} type="button" aria-pressed={shelf === value} data-v={value} onClick={() => setShelf(value)}>{label}</button>)}
    </div>
  );
}

export function Shelf({ id, children }) {
  const { shelf } = useContext(ShelfContext);
  return <section className="sec t0" id={id} data-shelf={id} hidden={!!shelf && shelf !== id}>{children}</section>;
}
