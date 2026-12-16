'use client';
// Hero portrait as a short clip driven by the scroll: it fades in on load (CSS animation of .vh-bg), then
// scrolling through the hero moves the clip forward and back. With reduced motion the poster stays still.
// Preview: ?v=2 picks another variant.
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cx } from '@/lib/cx';

export default function HeroScrub({ variants, alt }) {
  const video = useRef(null);
  const [clip, setClip] = useState(variants[0]);

  useEffect(() => {
    const n = Number(new URLSearchParams(location.search).get('v'));
    if (variants[n - 1]) setClip(variants[n - 1]);
  }, [variants]);

  useEffect(() => {
    const el = video.current;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    let tween;
    const bind = () => {
      el.pause();
      tween = gsap.fromTo(el, { currentTime: 0 }, {
        currentTime: el.duration - 0.05, ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top top', end: '75% top', scrub: 0.6 },
      });
    };
    // Safari only paints seeked frames once the clip has started playing
    el.play().then(() => el.pause()).catch(() => {});
    if (el.readyState >= 1) bind(); else el.addEventListener('loadedmetadata', bind, { once: true });
    return () => { el.removeEventListener('loadedmetadata', bind); tween?.scrollTrigger?.kill(); tween?.kill(); };
  }, [clip]);

  return (
    <video key={clip.src} ref={video} className={cx('vh-bg', clip.wide && 'vh-wide')} src={clip.src} poster={clip.poster}
      muted playsInline preload="auto" disablePictureInPicture role="img" aria-label={alt} />
  );
}
