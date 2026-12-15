(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  $('#year').textContent = new Date().getFullYear();
  const header = $('.site-header'), toggle = $('.menu-toggle'), motionOk = !matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Menu
  const setMenu = open => { header.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', window.t(open ? 'Fermer le menu' : 'Ouvrir le menu')); };
  toggle.addEventListener('click', () => setMenu(!header.classList.contains('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && header.classList.contains('open')) { setMenu(false); toggle.focus(); } });
  document.addEventListener('portfolio:language', () => setMenu(header.classList.contains('open')));

  // Copy e-mail
  $('.copy-email')?.addEventListener('click', async () => { const s = $('.copy-status'); try { await navigator.clipboard.writeText($('.contact-bottom a').textContent.trim()); s.textContent = window.t('Adresse copiée.'); } catch { s.textContent = window.t('Cliquez sur l’adresse pour écrire, ou sélectionnez-la pour la copier.'); } });

  // Touch gallery: where am I, how many are left
  const strip = $('.works-track'), count = $('.works-count');
  if (strip && count) {
    const cards = $$('.work', strip); let asked = false;
    const where = () => { asked = false; const x = strip.scrollLeft, max = strip.scrollWidth - strip.clientWidth, i = max > 4 && x > max - 4 ? cards.length - 1 : cards.reduce((b, c, k) => Math.abs(c.offsetLeft - cards[0].offsetLeft - x) < Math.abs(cards[b].offsetLeft - cards[0].offsetLeft - x) ? k : b, 0); $('span', count).textContent = `${i + 1} / ${cards.length}`; $('i', count).style.transform = `scaleX(${(i + 1) / cards.length})`; };
    strip.addEventListener('scroll', () => { if (!asked) { asked = true; requestAnimationFrame(where); } }, {passive: true}); where();
  }


  let lenis;
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const el = $(a.getAttribute('href')); if (!el) return; e.preventDefault(); lenis ? lenis.scrollTo(el, {offset: -70}) : window.scrollTo({top: el.getBoundingClientRect().top + scrollY - 70, behavior: motionOk ? 'smooth' : 'instant'}); if (a.classList.contains('skip-link')) { el.tabIndex = -1; el.focus({preventScroll: true}); } }));
  if (!window.gsap || !motionOk) { document.documentElement.classList.add('ready'); return; }
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);
  ScrollTrigger.config({ignoreMobileResize: true});
  const mm = gsap.matchMedia(), wide = '(min-width: 1001px) and (hover: hover)';
  // Lenis smooths the wheel and the trackpad, one clock for everything. Touch keeps the native inertia of the phone.
  if (window.Lenis) {
    lenis = window.lenis = new Lenis({lerp: .075, wheelMultiplier: .9, smoothWheel: true, syncTouch: false, autoRaf: false, prevent: node => !!node.closest?.('.chat-panel')});
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    document.documentElement.classList.add('lenis-on');
    document.querySelector('.chat-panel')?.setAttribute('data-lenis-prevent', '');
  }
  const settle = (split, el) => { split.revert(); el.textContent = window.t(el.dataset.fr); };
  const seen = (trigger, start = 'top 88%') => ({trigger, start, once: true});

  // Every page opens on its title
  const title = $('h1');
  // Home hero title keeps its accent span (dual-language spans): split on motion, revert after.
  const splitHero = () => {
    if (!title?.hasAttribute('data-split-hero')) return false;
    const h = SplitText.create(title, {type: 'lines', mask: 'lines', linesClass: 'line'});
    gsap.from(h.lines, {yPercent: 110, duration: 1.2, stagger: .1, ease: 'expo.out', onComplete: () => { h.revert(); ScrollTrigger.refresh(); }});
    return true;
  };
  document.addEventListener('portfolio:language', () => splitHero());
  (document.fonts?.ready || Promise.resolve()).then(() => {
    if (!splitHero()) {
      const h = SplitText.create(title, {type: 'lines', mask: 'lines', linesClass: 'line'});
      gsap.from(h.lines, {yPercent: 110, duration: 1.2, stagger: .1, ease: 'expo.out', onComplete: () => { settle(h, title); ScrollTrigger.refresh(); }});
    }
    gsap.from($$('.hero-lead, .hero-actions > *, .page-lead > *, .contact-intro > :not(h1), .project-wizard'), {y: 26, autoAlpha: 0, duration: .9, stagger: .07, delay: .35, ease: 'expo.out', clearProps: 'transform,opacity,visibility'});
    // Titles are split only when they arrive, so the page opens without measuring them all.
    $$('h2', $('main')).filter(el => !el.closest('dialog') && el.closest('section') && !el.closest('.project-wizard,.case-story')).forEach(el => ScrollTrigger.create({trigger: el, start: 'top 98%', once: true, onEnter: () => { const s = SplitText.create(el, {type: 'lines', mask: 'lines'}); gsap.from(s.lines, {yPercent: 105, duration: .9, ease: 'power4.out', stagger: .08, onComplete: () => settle(s, el)}); }}));
  }).finally(() => document.documentElement.classList.add('ready'));

  // Home opening: the points disperse as the reader leaves
  if ($('.hero')) {
    ScrollTrigger.create({trigger: '.hero', start: 'top top', end: 'bottom top', onUpdate: s => { if (window.heroPoints) window.heroPoints.spread = s.progress * .55; }});
    gsap.to('.hero-text', {yPercent: -14, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});
  }
  if ($('.marquee-track')) {
    const loop = gsap.to('.marquee-track', {xPercent: -50, duration: 26, ease: 'none', repeat: -1});
    let speed = 1, dir = 1;
    const ease = () => { speed += (dir - speed) * .05; loop.timeScale(speed || .01); };
    ScrollTrigger.create({trigger: '.trust', start: 'top bottom', end: 'bottom top', onToggle: s => { loop.paused(!s.isActive); gsap.ticker[s.isActive ? 'add' : 'remove'](ease); }, onUpdate: s => { const v = s.getVelocity(); dir = v < 0 ? -1 : 1; speed = gsap.utils.clamp(-4, 4, dir + v / 500); }});
  }
  const spoken = $('.spoken');
  if (spoken) {
    let tween;
    const speak = () => { tween?.scrollTrigger?.kill(); const text = window.t(spoken.dataset.source), reader = document.createElement('span'), visual = document.createElement('span'); reader.className = 'sr-only'; reader.textContent = text; visual.setAttribute('aria-hidden', 'true'); text.split(' ').forEach((w, i) => { const s = document.createElement('span'); s.className = 'word'; s.textContent = w; visual.append(...(i ? [' ', s] : [s])); }); spoken.replaceChildren(reader, visual); tween = gsap.fromTo(visual.children, {opacity: .16}, {opacity: 1, stagger: .1, ease: 'none', scrollTrigger: {trigger: spoken, start: 'top 80%', end: 'bottom 45%', scrub: .3}}); };
    speak(); document.addEventListener('portfolio:language', speak);
  }

  // Lists unfold like a table of contents
  $$('.rows, section .packs, .jobs, .awards, .steps, .when ul, .columns, .gains, .doubts ul, .training-list, .footer-grid').forEach(list => gsap.from(list.children, {y: 26, opacity: 0, duration: .7, stagger: .05, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: seen(list, 'top 88%')}));
  // Pictures are uncovered, then breathe with the scroll
  $$('.case-row .frame, .case-cover .frame, .case-plates .frame, .proof-grid .frame, .training-media, .about-photo img').forEach(m => gsap.from(m, {y: 40, opacity: 0, duration: .9, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: seen(m, 'top 94%')}));
  $$('.case-row .frame img').forEach(i => gsap.fromTo(i, {scale: 1.14}, {scale: 1, ease: 'none', scrollTrigger: {trigger: i, start: 'top bottom', end: 'bottom top', scrub: true}}));
  if ($('.method-line')) gsap.from('.method-line path', {drawSVG: '0%', ease: 'none', scrollTrigger: {trigger: '.method-body', start: 'top 75%', end: 'bottom 60%', scrub: .5}});
  $$('[data-count]').forEach(el => { const o = {v: 0}; gsap.to(o, {v: +el.dataset.count, duration: 1.6, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(o.v); }, scrollTrigger: seen(el, 'top 92%')}); });
  gsap.from('.footer-name', {yPercent: 50, ease: 'none', scrollTrigger: {trigger: '.site-footer', start: 'top bottom', end: 'bottom bottom', scrub: true}});

  // Prices draw their own bar, long captures scroll inside their window
  $$('section .bar').forEach(b => gsap.from(b, {scaleX: 0, duration: 1.3, ease: 'expo.out', clearProps: 'transform', scrollTrigger: seen(b, 'top 96%')}));
  $$('.scroller').forEach(f => { const img = $('img', f); gsap.fromTo(img, {y: 0}, {y: () => -Math.max(0, img.offsetHeight - f.clientHeight), ease: 'none', scrollTrigger: {trigger: f, start: 'clamp(top 60%)', end: 'bottom 20%', scrub: true, invalidateOnRefresh: true}}); });

  // Works travel sideways while the home page stays pinned
  if ($('.works-track')) mm.add(wide, () => {
    const track = $('.works-track'), dist = () => track.scrollWidth - innerWidth;
    const slide = gsap.to(track, {x: () => -dist(), ease: 'none', scrollTrigger: {id: 'works', trigger: '.works', start: 'top top', end: () => '+=' + dist(), pin: '.works-inner', scrub: true, invalidateOnRefresh: true, anticipatePin: 1}});
    $$('.work').forEach(w => {
      gsap.fromTo($('.work-frame img', w), {xPercent: -4.5}, {xPercent: 4.5, ease: 'none', scrollTrigger: {trigger: w, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true}});
      const phone = $('.phone', w); if (phone) gsap.fromTo(phone, {y: 80}, {y: -20, ease: 'none', scrollTrigger: {trigger: w, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true}});
    });
    // Keyboard users reach every project
    $$('.work-media').forEach(a => a.addEventListener('focus', () => { const st = slide.scrollTrigger, x = a.closest('.work').offsetLeft - innerWidth * .06, to = st.start + gsap.utils.clamp(0, dist(), x); lenis ? lenis.scrollTo(to, {immediate: true, force: true}) : scrollTo(0, to); }));
  });

  // Photographs: a sticky screen, the page scroll drives the strip. Sticky is held by the browser, so touch stays smooth.
  const run = $('.moments');
  if (run) {
    const view = $('.moments-view', run), track = $('.moments-track', run), label = $('.moments-count span', run), bar = $('.moments-count i', run), total = track.children.length;
    run.classList.add('run');
    const dist = () => Math.max(0, track.scrollWidth - view.clientWidth);
    const fit = () => { run.style.height = `calc(100svh + ${Math.round(dist() * (innerWidth < 1001 ? 1.25 : 1))}px)`; };
    fit(); ScrollTrigger.addEventListener('refreshInit', fit);
    let shown = 0;
    const move = s => { bar.style.transform = `scaleX(${(1 + s.progress * (total - 1)) / total})`; const n = Math.round(s.progress * (total - 1)) + 1; if (n !== shown) { shown = n; label.textContent = `${n} / ${total}`; } };
    gsap.fromTo(track, {x: 0}, {x: () => -dist(), ease: 'none', force3D: true, scrollTrigger: {id: 'moments', trigger: run, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true, refreshPriority: -1, onUpdate: move, onRefresh: move}});
  }

  // Pointer details, only where a real pointer exists
  mm.add(wide, () => {
    const cursor = $('.cursor'), label = $('span', cursor), cx = gsap.quickTo(cursor, 'x', {duration: .35, ease: 'power3'}), cy = gsap.quickTo(cursor, 'y', {duration: .35, ease: 'power3'});
    const preview = $('.award-preview'), px = gsap.quickTo(preview, 'x', {duration: .5, ease: 'power3'}), py = gsap.quickTo(preview, 'y', {duration: .5, ease: 'power3'});
    const move = e => { cx(e.clientX); cy(e.clientY); px(e.clientX); py(e.clientY); };
    addEventListener('pointermove', move);
    $$('[data-cursor]').forEach(el => { el.addEventListener('pointerenter', () => { label.textContent = window.t(el.dataset.cursor); cursor.classList.add('on'); }); el.addEventListener('pointerleave', () => cursor.classList.remove('on')); });
    $$('.awards li[data-image]').forEach(li => { li.addEventListener('pointerenter', () => { $('img', preview).src = li.dataset.image; preview.classList.add('on'); }); li.addEventListener('pointerleave', () => preview.classList.remove('on')); });
    return () => removeEventListener('pointermove', move);
  });
  // Lemuria: header hides downward, hero frame tilts flat, approval card lands, service steps drive the night pane.
  ScrollTrigger.create({start: 0, end: 'max', onUpdate: self => {
    if (header.classList.contains('open')) { header.classList.remove('hide'); return; }
    header.classList.toggle('sc', self.scroll() > 10);
    header.classList.toggle('hide', self.direction === 1 && self.scroll() > 160);
  }});
  if ($('.hero-frame')) gsap.fromTo('#heroFrame', {rotateX: 16, scale: .88, y: 40}, {rotateX: 0, scale: 1, y: 0, ease: 'none', scrollTrigger: {trigger: '.hero-stage', start: 'top 95%', end: 'top 15%', scrub: true}});
  if ($('#appr')) gsap.from('#appr', {y: 40, opacity: 0, duration: 1, ease: 'power3.out', delay: 1.2, onComplete: () => gsap.delayedCall(1.8, () => { const b = $('#ok'); if (b) { b.textContent = window.t('Envoyée'); gsap.fromTo(b, {scale: .9}, {scale: 1, duration: .45, ease: 'back.out(3)'}); } })});
  const mkSteps = $$('.mk .step'), mkLayers = $$('.mk-layer');
  if (mkSteps.length && mkLayers.length) {
    const showMk = i => { mkSteps.forEach((st, k) => st.classList.toggle('on', k === i)); mkLayers.forEach((l, k) => l.classList.toggle('on', k === i)); };
    showMk(0);
    mkSteps.forEach((st, i) => ScrollTrigger.create({trigger: st, start: 'top 55%', end: 'bottom 55%', onToggle: x => x.isActive && showMk(i)}));
  }
  addEventListener('load', () => ScrollTrigger.refresh());
})();
