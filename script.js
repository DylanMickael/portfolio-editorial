(() => {
  document.querySelector('#year').textContent = new Date().getFullYear();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('.hero');
  const voice = document.querySelector('.voice-photo');
  const code = document.querySelector('.code-photo');
  const facetText = document.querySelector('#facet-text');
  const facets = {
    code: 'Je conçois les sites, les outils et les automatisations qui font avancer votre entreprise. Puis je forme vos équipes à s’en servir.',
    voice: 'Slam, débat, prise de parole : j’explique clairement, je fais pratiquer, et vos équipes s’approprient ce qu’on construit.'
  };
  function updateFacet() { facetText.textContent = window.t(facets[hero.dataset.facet] || facets.code); }
  document.addEventListener('portfolio:language', updateFacet);
  document.querySelectorAll('button[data-facet]').forEach(button => button.addEventListener('click', () => {
    const isVoice = button.dataset.facet === 'voice';
    document.querySelectorAll('button[data-facet]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    hero.dataset.facet = button.dataset.facet; updateFacet();
    voice.setAttribute('aria-hidden', String(!isVoice)); code.setAttribute('aria-hidden', String(isVoice));
    if (window.gsap && !reduce.matches) {
      gsap.to(voice, {clipPath: isVoice ? 'inset(0% 0 0% 0)' : 'inset(0 0 100% 0)', duration: .8, ease: 'power3.inOut', overwrite: true});
      gsap.to(code, {opacity: isVoice ? 0 : 1, duration: .6, overwrite: true});
    } else { voice.style.clipPath = isVoice ? 'inset(0)' : 'inset(0 0 100% 0)'; code.style.opacity = isVoice ? '0' : '1'; }
  }));

  // Navigation: small-screen menu, and a contact bar once the hero is passed.
  const header = document.querySelector('.site-header'), toggle = header.querySelector('.menu-toggle');
  const setMenu = open => { header.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); toggle.textContent = window.t(open ? 'Fermer' : 'Menu'); };
  toggle.addEventListener('click', () => setMenu(!header.classList.contains('open')));
  header.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && header.classList.contains('open')) { setMenu(false); toggle.focus(); } });
  document.addEventListener('portfolio:language', () => setMenu(header.classList.contains('open')));
  const contactBar = header.querySelector('.header-contact'), contact = document.querySelector('#contact');
  const seen = new Map();
  const bar = new IntersectionObserver(entries => {
    entries.forEach(e => seen.set(e.target, e.isIntersecting));
    contactBar.classList.toggle('show', !seen.get(hero) && !seen.get(contact));
  });
  bar.observe(hero); bar.observe(contact);

  document.querySelector('.copy-email').addEventListener('click', async () => {
    const status = document.querySelector('.copy-status');
    const address = document.querySelector('.contact-bottom a').textContent.trim();
    try { await navigator.clipboard.writeText(address); status.textContent = window.t('Adresse copiée.'); }
    catch { status.textContent = window.t('Cliquez sur l’adresse pour écrire, ou sélectionnez-la pour la copier.'); }
  });

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    gsap.timeline({defaults: {ease: 'power3.out'}})
      .from('.hero-line', {y: 45, opacity: .1, duration: 1.1, stagger: .12})
      .from('.hero-person', {clipPath: 'inset(0 0 100% 0)', duration: 1.2}, .15);
    // The manifesto lights up word by word while scrolling, like a sentence being said.
    const spoken = document.querySelector('.spoken');
    let tween;
    const build = () => {
      tween?.scrollTrigger?.kill(); tween?.kill();
      const text = window.t(spoken.dataset.source);
      const reader = document.createElement('span'); reader.className = 'sr-only'; reader.textContent = text;
      const visual = document.createElement('span'); visual.setAttribute('aria-hidden', 'true');
      text.split(' ').forEach((word, i) => { const s = document.createElement('span'); s.className = 'word'; s.textContent = word; visual.append(...(i ? [' ', s] : [s])); });
      spoken.replaceChildren(reader, visual);
      tween = gsap.fromTo(visual.children, {opacity: .22}, {opacity: 1, stagger: .1, ease: 'none', scrollTrigger: {trigger: spoken, start: 'top 82%', end: 'bottom 48%', scrub: .4}});
    };
    build(); document.addEventListener('portfolio:language', build);
    return () => { document.removeEventListener('portfolio:language', build); spoken.textContent = window.t(spoken.dataset.source); };
  });
})();
