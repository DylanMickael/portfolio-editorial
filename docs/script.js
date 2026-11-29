(() => {
  document.querySelector('#year').textContent = new Date().getFullYear();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('.hero');
  const voice = document.querySelector('.voice-photo');
  const code = document.querySelector('.code-photo');
  const facetText = document.querySelector('#facet-text');
  function updateFacet(){
    const isVoice=hero.dataset.facet==='voice';
    facetText.textContent=window.t(isVoice?'Le slam, les débats, Artceni. Des idées à défendre, des histoires à partager.':'Je crée des sites web, des applications et des automatisations. Des outils pour vos projets et vos équipes.');
  }
  document.addEventListener('portfolio:language',updateFacet);
  document.querySelectorAll('button[data-facet]').forEach(button => button.addEventListener('click', () => {
    const isVoice = button.dataset.facet === 'voice';
    document.querySelectorAll('button[data-facet]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    hero.dataset.facet = button.dataset.facet;updateFacet();
    voice.setAttribute('aria-hidden',String(!isVoice));code.setAttribute('aria-hidden',String(isVoice));
    if (window.gsap && !reduce.matches) {
      gsap.to(voice,{clipPath:isVoice?'inset(0% 0 0% 0)':'inset(0 0 100% 0)',duration:.8,ease:'power3.inOut',overwrite:true});
      gsap.to(code,{opacity:isVoice?0:1,duration:.6,overwrite:true});
    } else {voice.style.clipPath=isVoice?'inset(0)':'inset(0 0 100% 0)';code.style.opacity=isVoice?'0':'1';}
  }));
  document.querySelector('.copy-email').addEventListener('click',async()=>{
    const status=document.querySelector('.copy-status');
    try{await navigator.clipboard.writeText('mickaelrakotonarivo@gmail.com');status.textContent=window.t('Adresse copiée.');}
    catch{status.textContent=window.t('Cliquez sur l’adresse pour écrire, ou sélectionnez-la pour la copier.');}
  });
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
    gsap.timeline({defaults:{ease:'power3.out'}}).from('.hero-line',{y:45,opacity:.1,duration:1.1,stagger:.12}).from('.hero-person',{y:45,duration:1.2},.15).from('.hero-side,.hero-cta,.hero-bottom',{opacity:0,y:18,duration:.8,stagger:.1},.55);
  });
})();
