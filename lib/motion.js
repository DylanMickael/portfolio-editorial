// The page's Lenis instance, so dialogs can pause smooth scrolling, and the reduced-motion check.
let lenis = null;
export const setLenis = l => { lenis = l; };
export const pauseScroll = () => lenis?.stop();
export const resumeScroll = () => lenis?.start();
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
