'use client';
// Glass header with the launch banner, language menu, theme switch and the mobile menu.
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/icons';
import { cx } from '@/lib/cx';

function ThemeSwitch({ label }) {
  const toggle = () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    localStorage.setItem('dr-theme', root.dataset.theme);
  };
  return <button className="ico" id="th" type="button" aria-label={label} onClick={toggle}><svg className="su"><use href="#su" /></svg><svg className="mo"><use href="#mo" /></svg></button>;
}

function LanguageMenu({ label, current, options }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    const away = e => { if (!box.current?.contains(e.target)) setOpen(false); };
    const esc = e => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('click', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('click', away); document.removeEventListener('keydown', esc); };
  }, []);
  return (
    <div className={cx('lang', open && 'open')} ref={box}>
      <button type="button" aria-expanded={open} aria-label={label} onClick={e => { e.stopPropagation(); setOpen(!open); }}><Icon id="gl" /><span>{current.toUpperCase()}</span></button>
      <ul>
        {options.map(o => (
          <li key={o.locale}><a href={o.href} hrefLang={o.locale} lang={o.locale} aria-current={o.locale === current ? 'true' : undefined} onClick={() => localStorage.setItem('dr-lang', o.locale)}>{o.name}<small>{o.locale.toUpperCase()}</small></a></li>
        ))}
      </ul>
    </div>
  );
}

/** Header turns solid after a little scroll and hides while scrolling down. */
function useHeaderScroll(menuOpen) {
  const [state, setState] = useState({ scrolled: false, hidden: false });
  const last = useRef(0), menu = useRef(menuOpen);
  menu.current = menuOpen;
  useEffect(() => {
    const onScroll = () => {
      const y = scrollY, dy = y - last.current;
      last.current = y;
      setState(s => {
        const scrolled = y > 8;
        if (menu.current) return { ...s, scrolled };
        const hidden = y < 200 ? false : dy > 2 ? true : dy < -4 ? false : s.hidden;
        return s.scrolled === scrolled && s.hidden === hidden ? s : { scrolled, hidden };
      });
    };
    onScroll(); // a page opened on an anchor or a restored position starts scrolled
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);
  return state;
}

export default function Header({ t, home, links, contact, languages, locale, banner }) {
  const [menu, setMenu] = useState(false);
  const { scrolled, hidden } = useHeaderScroll(menu);
  const dismiss = () => { document.documentElement.classList.remove('has-ban'); try { localStorage.setItem('dr-ban', '1'); } catch {} };
  return (
    <>
      <header className={cx('hd', scrolled && 'sc', hidden && 'hide')} id="hd">
        {banner && (
          <div className="ban" id="ban"><span className="ban-t">{banner.tag}</span><span className="ban-x">{banner.text}</span><a href={banner.href}>{banner.cta}<Icon id="ar" /></a><button type="button" id="banx" aria-label={banner.close} onClick={dismiss}><Icon id="x" /></button></div>
        )}
        <div className="w nav">
          <a className="logo" href={home} aria-label={t.homeLabel}><img src="/brand/mark.svg" alt="" width="32" height="32" /><b>{t.brand}</b></a>
          <nav aria-label={t.label}>{links.map(n => <a key={n.href} href={n.href} aria-current={n.current ? 'page' : undefined}>{n.label}</a>)}</nav>
          <div className="nend">
            <LanguageMenu label={t.language} current={locale} options={languages} />
            <ThemeSwitch label={t.theme} />
            <a className="btn p hide-m" href={contact}>{t.cta}</a>
            <button className="ico mb" id="mb" type="button" aria-expanded={menu} aria-controls="mnav" aria-label={t.menu} onClick={() => setMenu(!menu)}><Icon id="mn" /></button>
          </div>
        </div>
      </header>
      <nav className={cx('mnav', menu && 'open')} id="mnav" aria-label={t.label} inert={!menu}>
        {links.map(n => <a key={n.href} href={n.href} aria-current={n.current ? 'page' : undefined}>{n.label}<Icon id="ar" /></a>)}
        <a className="btn p" href={contact}>{t.cta}</a>
      </nav>
    </>
  );
}
