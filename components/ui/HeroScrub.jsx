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
    let tween, url, gone = false;
    const bind = () => {
      el.pause();
      tween = gsap.fromTo(el, { currentTime: 0 }, {
        currentTime: el.duration - 0.05, ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top top', end: '75% top', scrub: 0.6 },
      });
    };
    // The clip is read from memory: a blob can be seeked anywhere, whatever the host does with byte ranges.
    fetch(clip.src).then(r => r.blob()).then(blob => {
      if (gone) return;
      url = URL.createObjectURL(blob);
      el.addEventListener('loadedmetadata', bind, { once: true });
      el.src = url;
      // Safari only paints seeked frames once the clip has started playing
      el.play().then(() => el.pause()).catch(() => {});
    }).catch(() => {});
    return () => { gone = true; el.removeEventListener('loadedmetadata', bind); tween?.scrollTrigger?.kill(); tween?.kill(); if (url) URL.revokeObjectURL(url); };
  }, [clip]);

  return (
    <video key={clip.src} ref={video} className={cx('vh-bg', clip.wide && 'vh-wide')} poster={clip.poster}
      muted playsInline preload="none" disablePictureInPicture role="img" aria-label={alt} />
  );
}
