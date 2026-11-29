(() => {
  const menu = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#navigation');
  function closeMenu(restoreFocus = false) {
    menu.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    if (restoreFocus) menu.focus();
  }
  menu.addEventListener('click', () => {
    const isOpen = menu.getAttribute('aria-expanded') === 'true';
    if (isOpen) closeMenu();
    else {
      menu.setAttribute('aria-expanded', 'true');
      navigation.classList.add('is-open');
      document.body.classList.add('menu-open');
    }
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') closeMenu(true);
    if (e.key === 'Tab' && menu.getAttribute('aria-expanded') === 'true') {
      const items = [menu, ...navigation.querySelectorAll('a')];
      const first = items[0], last = items.at(-1);
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  matchMedia('(min-width: 601px)').addEventListener('change', e => { if (e.matches) closeMenu(); });
  document.querySelector('#year').textContent = new Date().getFullYear();
  document.querySelector('.copy-email').addEventListener('click', async () => {
    const status = document.querySelector('.copy-status');
    try {
      await navigator.clipboard.writeText('mickaelrakotonarivo@gmail.com');
      status.textContent = 'Adresse copiée.';
    } catch {
      status.textContent = 'Sélectionnez l’adresse pour la copier, ou cliquez dessus pour écrire.';
    }
  });
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro.from('.hero h1 .line > span', { yPercent: 105, duration: 1, stagger: .1 })
      .from('.hero-intro, .hero-bottom', { y: 15, opacity: 0, duration: .65, stagger: .1 }, .35)
      .from('.hero-tile', { y: 35, duration: .9, stagger: .1 }, .25);
    gsap.from('.portrait-frame > img', {
      clipPath: 'inset(0 0 14% 0)', scale: 1.04, duration: 1.2, ease: 'power3.out',
      scrollTrigger: { trigger: '.portrait-frame', start: 'top 78%', once: true }
    });
  });
})();
