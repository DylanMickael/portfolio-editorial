(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  $('#year').textContent = new Date().getFullYear();
  const header = $('.site-header'), toggle = $('.menu-toggle');

  // Menu
  const setMenu = open => { header.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); toggle.textContent = window.t(open ? 'Fermer' : 'Menu'); };
  toggle.addEventListener('click', () => setMenu(!header.classList.contains('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && header.classList.contains('open')) { setMenu(false); toggle.focus(); } });
  document.addEventListener('portfolio:language', () => setMenu(header.classList.contains('open')));

  // Service tabs
  const tabs = $$('[role=tab]'), marker = $('.tab-marker');
  const moveMarker = tab => { marker.style.transform = `translate(${tab.offsetLeft}px,${tab.offsetTop}px)`; marker.style.width = tab.offsetWidth + 'px'; marker.style.height = tab.offsetHeight + 'px'; };
  const select = (tab, focus) => {
    tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; $('#' + t.getAttribute('aria-controls')).hidden = !on; });
    moveMarker(tab); if (focus) tab.focus();
    if (window.gsap && motionOk) gsap.fromTo($$('.panel:not([hidden]) .panel-intro > *, .panel:not([hidden]) .packs li'), {y: 28, autoAlpha: 0}, {y: 0, autoAlpha: 1, duration: .55, stagger: .06, ease: 'power3.out', overwrite: true, clearProps: 'transform'});
    window.ScrollTrigger?.refresh();
  };
  tabs.forEach((tab, i) => { tab.addEventListener('click', () => select(tab)); tab.addEventListener('keydown', e => { const d = {ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1}[e.key]; if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length], true); } if (e.key === 'Home') { e.preventDefault(); select(tabs[0], true); } if (e.key === 'End') { e.preventDefault(); select(tabs.at(-1), true); } }); });
  const motionOk = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  tabs.forEach((t, i) => { $('#' + t.getAttribute('aria-controls')).hidden = i > 0; });
  const placeMarker = () => moveMarker(tabs.find(t => t.getAttribute('aria-selected') === 'true'));
  placeMarker(); new ResizeObserver(placeMarker).observe($('.tabs')); document.fonts?.ready.then(placeMarker);

  // Copy e-mail
  $('.copy-email').addEventListener('click', async () => { const s = $('.copy-status'); try { await navigator.clipboard.writeText($('.contact-bottom a').textContent.trim()); s.textContent = window.t('Adresse copiée.'); } catch { s.textContent = window.t('Cliquez sur l’adresse pour écrire, ou sélectionnez-la pour la copier.'); } });

  let smoother;
  window.scrollToTarget = (target, offset = 90) => { const el = typeof target === 'string' ? $(target) : target; if (smoother) smoother.scrollTo(el, true, `top ${offset}px`); else window.scrollTo({top: el.getBoundingClientRect().top + scrollY - offset, behavior: motionOk ? 'smooth' : 'instant'}); };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const el = $(a.getAttribute('href')); if (!el) return; e.preventDefault(); setMenu(false); const pin = el.id === 'realisations' && window.ScrollTrigger?.getById('works'); if (pin && smoother) smoother.scrollTo(pin.start + 2, true); else window.scrollToTarget(el, el.id === 'contenu' ? 0 : 70); history.replaceState(null, '', '#' + el.id); if (a.classList.contains('skip-link')) { el.tabIndex = -1; el.focus({preventScroll: true}); } }));
  if (!window.gsap || !motionOk) { document.documentElement.classList.add('ready'); return; }
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText, DrawSVGPlugin);
  const mm = gsap.matchMedia(), wide = '(min-width: 1001px) and (hover: hover)';
  mm.add(wide, () => { smoother = ScrollSmoother.create({wrapper: '#smooth-wrapper', content: '#smooth-content', smooth: 1.1, effects: false}); return () => { smoother?.kill(); smoother = null; }; });

  const settle = (split, el) => { split.revert(); const node = typeof el === 'string' ? $(el) : el; node.textContent = window.t(node.dataset.fr); };

  // Opening
  const open = () => {
    const h = SplitText.create('#hero-title', {type: 'lines', mask: 'lines', linesClass: 'line'});
    gsap.timeline({defaults: {ease: 'expo.out'}}).from(h.lines, {yPercent: 110, duration: 1.3, stagger: .11, onComplete: () => settle(h, '#hero-title')}).from('.hero-lead', {y: 30, autoAlpha: 0, duration: .9}, .45).from('.hero-actions > *', {y: 30, autoAlpha: 0, duration: .8, stagger: .08}, .6).from('.site-header', {yPercent: -100, duration: .9, clearProps: 'transform'}, .2).from('.chat-launcher', {scale: 0, duration: .8, ease: 'back.out(1.7)', clearProps: 'transform'}, 1.1);
  };
  (document.fonts?.ready || Promise.resolve()).then(open).finally(() => document.documentElement.classList.add('ready'));

  // Hero leaves: the points disperse
  gsap.to({v: 0}, {v: 1, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true, onUpdate: s => { if (window.heroPoints) window.heroPoints.spread = s.progress * .55; }}});
  gsap.to('.hero-text', {yPercent: -18, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});

  // Marquee reacts to scroll speed and direction
  const loop = gsap.to('.marquee-track', {xPercent: -50, duration: 26, ease: 'none', repeat: -1});
  ScrollTrigger.create({onUpdate: s => { const v = s.getVelocity(); gsap.to(loop, {timeScale: gsap.utils.clamp(-5, 5, v / 260) || 1, duration: .2, overwrite: true}); gsap.to(loop, {timeScale: v < 0 ? -1 : 1, duration: 1.2, delay: .25}); }});

  // The promise is spoken word by word
  const spoken = $('.spoken'); let tween;
  const speak = () => { tween?.scrollTrigger?.kill(); const text = window.t(spoken.dataset.source), reader = document.createElement('span'), visual = document.createElement('span'); reader.className = 'sr-only'; reader.textContent = text; visual.setAttribute('aria-hidden', 'true'); text.split(' ').forEach((w, i) => { const s = document.createElement('span'); s.className = 'word'; s.textContent = w; visual.append(...(i ? [' ', s] : [s])); }); spoken.replaceChildren(reader, visual); tween = gsap.fromTo(visual.children, {opacity: .16}, {opacity: 1, stagger: .1, ease: 'none', scrollTrigger: {trigger: spoken, start: 'top 80%', end: 'bottom 45%', scrub: .3}}); };
  speak(); document.addEventListener('portfolio:language', speak);

  // Section titles rise behind a mask
  const heads = () => $$('.section-head h2, #training-title, #about-title, #quote-title').forEach(el => { const s = SplitText.create(el, {type: 'lines', mask: 'lines'}); gsap.from(s.lines, {yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .1, scrollTrigger: {trigger: el, start: 'top 88%', once: true}, onComplete: () => settle(s, el)}); });
  document.fonts?.ready.then(heads);
  gsap.from('.tabs button', {x: -50, autoAlpha: 0, duration: .8, stagger: .07, ease: 'power3.out', scrollTrigger: {trigger: '.service-grid', start: 'top 78%', once: true}, onComplete: placeMarker});

  // Works travel sideways while the page stays pinned
  mm.add(wide, () => {
    const track = $('.works-track'), dist = () => track.scrollWidth - innerWidth;
    const slide = gsap.to(track, {x: () => -dist(), ease: 'none', scrollTrigger: {id: 'works', trigger: '.works', start: 'top top', end: () => '+=' + dist(), pin: '.works-inner', scrub: true, invalidateOnRefresh: true, anticipatePin: 1}});
    $$('.work').forEach(w => {
      gsap.fromTo($('.work-frame img', w), {xPercent: -4.5}, {xPercent: 4.5, ease: 'none', scrollTrigger: {trigger: w, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true}});
      const phone = $('.phone', w); if (phone) gsap.fromTo(phone, {y: 90, rotate: 7}, {y: -20, rotate: -3, ease: 'none', scrollTrigger: {trigger: w, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true}});
    });
    // Keyboard users reach every project
    $$('.work-media').forEach(a => a.addEventListener('focus', () => { const st = slide.scrollTrigger, x = a.closest('.work').offsetLeft - innerWidth * .06, to = st.start + gsap.utils.clamp(0, dist(), x); smoother ? smoother.scrollTo(to, false) : scrollTo(0, to); }));
  });

  // Method line, media reveals, figures
  gsap.from('.method-line path', {drawSVG: '0%', ease: 'none', scrollTrigger: {trigger: '.method-body', start: 'top 75%', end: 'bottom 60%', scrub: .5}});
  $$('.steps li').forEach((li, i) => gsap.from(li, {y: 70, autoAlpha: 0, duration: .9, delay: i * .08, ease: 'power3.out', scrollTrigger: {trigger: '.steps', start: 'top 82%', once: true}}));
  $$('.training-media, .about-photo').forEach(m => { gsap.from(m, {clipPath: 'inset(100% 0 0 0)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: {trigger: m, start: 'top 85%', once: true}}); gsap.fromTo($('img', m), {scale: 1.18}, {scale: 1, ease: 'none', scrollTrigger: {trigger: m, start: 'top bottom', end: 'bottom top', scrub: true}}); });
  gsap.from('.workshops article', {y: 90, autoAlpha: 0, stagger: .12, duration: .9, ease: 'power3.out', scrollTrigger: {trigger: '.workshops', start: 'top 82%', once: true}});
  $$('[data-count]').forEach(el => { const o = {v: 0}; gsap.to(o, {v: +el.dataset.count, duration: 1.6, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(o.v); }, scrollTrigger: {trigger: el, start: 'top 90%', once: true}}); });
  gsap.from('.footer-name', {yPercent: 60, ease: 'none', scrollTrigger: {trigger: '.site-footer', start: 'top bottom', end: 'bottom bottom', scrub: true}});

  // Pointer details, only where a real pointer exists
  mm.add(wide, () => {
    const cursor = $('.cursor'), label = $('span', cursor), cx = gsap.quickTo(cursor, 'x', {duration: .35, ease: 'power3'}), cy = gsap.quickTo(cursor, 'y', {duration: .35, ease: 'power3'});
    const preview = $('.award-preview'), px = gsap.quickTo(preview, 'x', {duration: .5, ease: 'power3'}), py = gsap.quickTo(preview, 'y', {duration: .5, ease: 'power3'});
    const move = e => { cx(e.clientX); cy(e.clientY); px(e.clientX); py(e.clientY); };
    addEventListener('pointermove', move);
    $$('[data-cursor]').forEach(el => { el.addEventListener('pointerenter', () => { label.textContent = window.t(el.dataset.cursor); cursor.classList.add('on'); }); el.addEventListener('pointerleave', () => cursor.classList.remove('on')); });
    $$('.awards li[data-image]').forEach(li => { li.addEventListener('pointerenter', () => { $('img', preview).src = li.dataset.image; preview.classList.add('on'); }); li.addEventListener('pointerleave', () => preview.classList.remove('on')); });
    $$('.button.primary, .header-contact').forEach(b => { const x = gsap.quickTo(b, 'x', {duration: .5, ease: 'power3'}), y = gsap.quickTo(b, 'y', {duration: .5, ease: 'power3'}); b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .25); y((e.clientY - r.top - r.height / 2) * .35); }); b.addEventListener('pointerleave', () => { x(0); y(0); }); });
    return () => removeEventListener('pointermove', move);
  });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
