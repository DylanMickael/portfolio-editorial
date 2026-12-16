'use client';
// Smooth scroll (Lenis) and the scroll-driven motion of the Lemuria landing, applied to the marked elements:
// [data-split] titles rise line by line, [data-up] blocks fade in, [data-count] numbers count up, [data-scrub] words light up.
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { setLenis } from '@/lib/motion';

const all = s => [...document.querySelectorAll(s)];

function animate({ desk }) {
  for (const el of all('[data-split]')) SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'ln', autoSplit: true, onSplit: s => gsap.from(s.lines, { yPercent: 110, duration: 1.1, stagger: 0.09, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }) });
  if (all('[data-up]').length) gsap.from('[data-up]', { y: 22, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', delay: 0.3 });
  for (const el of all('[data-scrub]')) SplitText.create(el, { type: 'words', autoSplit: true, onSplit: s => gsap.fromTo(s.words, { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el.closest('section'), start: 'top 72%', end: 'bottom 62%', scrub: true } }) });
  for (const row of all('.loc .it')) gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 88%', once: true } }).fromTo(row, { '--s': 0 }, { '--s': 1, duration: 1.1, ease: 'power3.inOut' }).from(row.children, { y: 26, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out' }, '<.2');
  for (const g of all('.ctl-g')) gsap.from(g.querySelectorAll('.row, .log li'), { y: 16, opacity: 0, stagger: 0.05, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: g, start: 'top 80%', once: true } });
  const locale = document.documentElement.lang === 'en' ? 'en-US' : 'fr-FR';
  for (const b of all('[data-count]')) {
    const n = +b.dataset.count, o = { v: 0 }, unit = b.querySelector('small')?.outerHTML || '', step = n >= 100000 ? 10000 : 1;
    const format = v => (Math.round(v / step) * step).toLocaleString(locale).replace(/[  ]/g, ' ');
    gsap.to(o, { v: n, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: b, start: 'top 90%', once: true }, onUpdate: () => { b.innerHTML = format(o.v) + unit; } });
  }
  for (const p of all('.pr')) gsap.from(p.querySelectorAll('.plan'), { y: 30, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 82%', once: true } });
  for (const c of all('.cards')) gsap.from(c.children, { y: 24, opacity: 0, stagger: 0.07, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 85%', once: true } });
  if (document.getElementById('big')) gsap.fromTo('#big', { yPercent: 45, opacity: 0.15 }, { yPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.end', start: 'top 75%', end: 'bottom bottom', scrub: true } });
  return desk;
}

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis, tick;
    if (!still) {
      lenis = new Lenis({ lerp: 0.09, anchors: { offset: -72 } });
      setLenis(lenis);
      lenis.on('scroll', ScrollTrigger.update);
      tick = t => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }
    const mm = gsap.matchMedia();
    mm.add({ ok: '(prefers-reduced-motion: no-preference)', desk: '(min-width: 1061px)' }, ctx => { if (ctx.conditions.ok) animate(ctx.conditions); });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => { mm.revert(); if (tick) gsap.ticker.remove(tick); lenis?.destroy(); setLenis(null); };
  }, []);
  return null;
}
