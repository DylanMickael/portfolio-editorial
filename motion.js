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

  let smoother;
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const el = $(a.getAttribute('href')); if (!el) return; e.preventDefault(); smoother ? smoother.scrollTo(el, true, 'top 70px') : window.scrollTo({top: el.getBoundingClientRect().top + scrollY - 70, behavior: motionOk ? 'smooth' : 'instant'}); if (a.classList.contains('skip-link')) { el.tabIndex = -1; el.focus({preventScroll: true}); } }));
  if (!window.gsap || !motionOk) { document.documentElement.classList.add('ready'); return; }
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText, DrawSVGPlugin);
  const mm = gsap.matchMedia(), wide = '(min-width: 1001px) and (hover: hover)';
  mm.add(wide, () => { smoother = ScrollSmoother.create({wrapper: '#smooth-wrapper', content: '#smooth-content', smooth: 1.1, effects: false}); return () => { smoother?.kill(); smoother = null; }; });
  const settle = (split, el) => { split.revert(); el.textContent = window.t(el.dataset.fr); };
  const seen = (trigger, start = 'top 88%') => ({trigger, start, once: true});

  // Every page opens on its title
  const title = $('h1');
  (document.fonts?.ready || Promise.resolve()).then(() => {
    const h = SplitText.create(title, {type: 'lines', mask: 'lines', linesClass: 'line'});
    gsap.from(h.lines, {yPercent: 110, duration: 1.2, stagger: .1, ease: 'expo.out', onComplete: () => settle(h, title)});
    gsap.from($$('.hero-lead, .hero-actions > *, .page-lead > *, .contact-intro > :not(h1), .project-wizard'), {y: 26, autoAlpha: 0, duration: .9, stagger: .07, delay: .35, ease: 'expo.out', clearProps: 'transform,opacity,visibility'});
    $$('h2', $('main')).filter(el => el.closest('section') && !el.closest('.project-wizard,.case-story')).forEach(el => { const s = SplitText.create(el, {type: 'lines', mask: 'lines'}); gsap.from(s.lines, {yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .1, scrollTrigger: seen(el), onComplete: () => settle(s, el)}); });
  }).finally(() => document.documentElement.classList.add('ready'));

  // Home opening: the points disperse as the reader leaves
  if ($('.hero')) {
    ScrollTrigger.create({trigger: '.hero', start: 'top top', end: 'bottom top', onUpdate: s => { if (window.heroPoints) window.heroPoints.spread = s.progress * .55; }});
    gsap.to('.hero-text', {yPercent: -14, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});
  }
  if ($('.marquee-track')) {
    const loop = gsap.to('.marquee-track', {xPercent: -50, duration: 26, ease: 'none', repeat: -1});
    ScrollTrigger.create({onUpdate: s => { const v = s.getVelocity(); gsap.to(loop, {timeScale: gsap.utils.clamp(-5, 5, v / 260) || 1, duration: .2, overwrite: true}); gsap.to(loop, {timeScale: v < 0 ? -1 : 1, duration: 1.2, delay: .25}); }});
  }
  const spoken = $('.spoken');
  if (spoken) {
    let tween;
    const speak = () => { tween?.scrollTrigger?.kill(); const text = window.t(spoken.dataset.source), reader = document.createElement('span'), visual = document.createElement('span'); reader.className = 'sr-only'; reader.textContent = text; visual.setAttribute('aria-hidden', 'true'); text.split(' ').forEach((w, i) => { const s = document.createElement('span'); s.className = 'word'; s.textContent = w; visual.append(...(i ? [' ', s] : [s])); }); spoken.replaceChildren(reader, visual); tween = gsap.fromTo(visual.children, {opacity: .16}, {opacity: 1, stagger: .1, ease: 'none', scrollTrigger: {trigger: spoken, start: 'top 80%', end: 'bottom 45%', scrub: .3}}); };
    speak(); document.addEventListener('portfolio:language', speak);
  }

  // Lists unfold like a table of contents
  $$('.rows, .packs, .jobs, .awards, .steps, .when ul, .columns, .gains, .doubts ul, .training-list, .scale-grid, .footer-grid').forEach(list => gsap.from(list.children, {clipPath: 'inset(0 0 100% 0)', y: 24, duration: .9, stagger: .07, ease: 'expo.out', clearProps: 'clipPath,transform', scrollTrigger: seen(list, 'top 86%')}));
  // Pictures are uncovered, then breathe with the scroll
  $$('.case-row .frame, .case-cover .frame, .case-plates .frame, .proof-grid .frame, .moments .frame, .training-media, .about-photo img').forEach(m => gsap.from(m, {clipPath: 'inset(0 0 100% 0)', duration: 1.3, ease: 'expo.inOut', clearProps: 'clipPath', scrollTrigger: seen(m, 'top 92%')}));
  $$('.case-row .frame img').forEach(i => gsap.fromTo(i, {scale: 1.14}, {scale: 1, ease: 'none', scrollTrigger: {trigger: i, start: 'top bottom', end: 'bottom top', scrub: true}}));
  if ($('.method-line')) gsap.from('.method-line path', {drawSVG: '0%', ease: 'none', scrollTrigger: {trigger: '.method-body', start: 'top 75%', end: 'bottom 60%', scrub: .5}});
  $$('[data-count]').forEach(el => { const o = {v: 0}; gsap.to(o, {v: +el.dataset.count, duration: 1.6, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(o.v); }, scrollTrigger: seen(el, 'top 92%')}); });
  gsap.from('.footer-name', {yPercent: 50, ease: 'none', scrollTrigger: {trigger: '.site-footer', start: 'top bottom', end: 'bottom bottom', scrub: true}});

  // Prices draw their own bar, long captures scroll inside their window
  $$('.bar').forEach(b => gsap.from(b, {scaleX: 0, duration: 1.3, ease: 'expo.out', clearProps: 'transform', scrollTrigger: seen(b, 'top 96%')}));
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
    $$('.work-media').forEach(a => a.addEventListener('focus', () => { const st = slide.scrollTrigger, x = a.closest('.work').offsetLeft - innerWidth * .06, to = st.start + gsap.utils.clamp(0, dist(), x); smoother ? smoother.scrollTo(to, false) : scrollTo(0, to); }));
  });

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
  addEventListener('load', () => ScrollTrigger.refresh());
})();
