'use client';
// Hero portrait: fades in on load (CSS animation of .vh-bg), then zooms in slowly while the hero scrolls away.
// With reduced motion it stays still. Preview: ?p=2 shows another photo.
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function HeroPhoto({ photos, alt }) {
  const img = useRef(null);
  const [photo, setPhoto] = useState(photos[0]);

  useEffect(() => {
    const n = Number(new URLSearchParams(location.search).get('p'));
    if (photos[n - 1]) setPhoto(photos[n - 1]);
  }, [photos]);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const el = img.current;
    const tween = gsap.fromTo(el, { '--z': 1 }, { '--z': 1.12, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top top', end: 'bottom top', scrub: true } });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, []);

  return <img ref={img} className="vh-bg" src={photo.src} width={photo.w} height={photo.h} alt={alt} fetchPriority="high" />;
}
