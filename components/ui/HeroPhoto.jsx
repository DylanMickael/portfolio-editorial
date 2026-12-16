'use client';
// Hero portrait, one photo per theme: it fades in on load (CSS animation of .vh-bg), then zooms in
// slowly while the hero scrolls away. With reduced motion it stays still.
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function HeroPhoto({ light, dark, alt }) {
  const img = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    // the zoom is a custom property on the hero, read by both photos
    const hero = img.current.parentElement;
    const tween = gsap.fromTo(hero, { '--z': 1 }, { '--z': 1.12, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, []);
  return (
    <>
      <img ref={img} className="vh-bg lt" src={light.src} width={light.w} height={light.h} alt={alt} fetchPriority="high" />
      <img className="vh-bg dk" src={dark.src} width={dark.w} height={dark.h} alt={alt} />
    </>
  );
}
