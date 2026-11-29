(() => {
  document.querySelector('#year').textContent = new Date().getFullYear();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('.hero');
  const voice = document.querySelector('.voice-photo');
  const code = document.querySelector('.code-photo');
  const facetText = document.querySelector('#facet-text');
  document.querySelectorAll('button[data-facet]').forEach(button => button.addEventListener('click', () => {
    const isVoice = button.dataset.facet === 'voice';
    document.querySelectorAll('button[data-facet]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    hero.dataset.facet = button.dataset.facet;
    facetText.innerHTML = isVoice ? 'Le slam, les débats, Artceni.<br>Des idées à défendre,<br>des histoires à partager.' : 'Je développe des sites et des outils IA.<br>Et je trouve aussi ma place<br>devant un micro.';
    voice.setAttribute('aria-hidden',String(!isVoice));
    code.setAttribute('aria-hidden',String(isVoice));
    if (window.gsap && !reduce.matches) {
      gsap.to(voice, {clipPath:isVoice?'inset(0% 0 0% 0)':'inset(0 0 100% 0)',duration:.8,ease:'power3.inOut',overwrite:true});
      gsap.to(code, {opacity:isVoice?0:1,duration:.6,overwrite:true});
    } else {
      voice.style.clipPath = isVoice?'inset(0)':'inset(0 0 100% 0)';code.style.opacity=isVoice?'0':'1';
    }
  }));
  document.querySelector('.copy-email').addEventListener('click', async () => {
    const status = document.querySelector('.copy-status');
    try {await navigator.clipboard.writeText('mickaelrakotonarivo@gmail.com');status.textContent='Adresse copiée.';}
    catch {status.textContent='Cliquez sur l’adresse pour écrire, ou sélectionnez-la pour la copier.';}
  });

  const quoteForm = document.querySelector('.quote-form');
  let quoteBrief = '';
  quoteForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!quoteForm.reportValidity()) return;
    const fields = new FormData(quoteForm);
    quoteBrief = `Bonjour Dylan,

Je souhaite obtenir un devis.

Nom : ${fields.get('name').trim()}
E-mail : ${fields.get('email').trim()}
Besoin : ${fields.get('type')}
Échéance : ${fields.get('deadline').trim() || 'À définir'}

Le projet :
${fields.get('brief').trim()}`;
    const link = document.querySelector('.quote-email-link');
    link.href = 'mailto:mickaelrakotonarivo@gmail.com?subject=' + encodeURIComponent('Demande de devis — ' + fields.get('type')) + '&body=' + encodeURIComponent(quoteBrief);
    document.querySelector('.quote-result').hidden = false;
    link.focus();
  });
  document.querySelector('.copy-brief').addEventListener('click', async () => {
    const status = document.querySelector('.brief-status');
    try {await navigator.clipboard.writeText(quoteBrief);status.textContent = 'Brief copié.';}
    catch {status.textContent = 'La copie n’est pas disponible. Utilisez le lien pour ouvrir votre messagerie.';}
  });
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    gsap.timeline({defaults:{ease:'power3.out'}})
      .from('.hero-line',{y:70,opacity:.1,duration:1.2,stagger:.12})
      .from('.hero-person',{y:70,duration:1.3},.15)
      .from('.hero-side,.hero-cta,.hero-bottom',{opacity:0,y:18,duration:.8,stagger:.1},.55);
    if(matchMedia('(min-width:1000px)').matches) {
      gsap.to('.hero-line:first-child',{x:-100,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
      gsap.to('.hero-line.second',{x:80,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
    }
  });
})();
