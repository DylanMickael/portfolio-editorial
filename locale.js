(() => {
 const dictionary=window.PORTFOLIO_EN||{};
 const stored=k=>{try{return localStorage.getItem(k)}catch{return null}};
 const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
 window.portfolioLang=new URLSearchParams(location.search).get('lang')||stored('portfolio-language')||'fr';
 if(!['fr','en'].includes(window.portfolioLang))window.portfolioLang='fr';
 window.t=s=>window.portfolioLang==='en'?(dictionary[s]||s):s;
 const texts=[];const attrs=[];
 const walker=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
  const node=walker.currentNode;if(node.parentElement?.closest('script,style,.language-toggle,.theme-toggle'))continue;
  const value=node.textContent.trim();if(value&&dictionary[value])texts.push({node,original:node.textContent,key:value});
 }
 document.querySelectorAll('[alt],[aria-label],[placeholder]').forEach(el=>{
  if(el.closest('.header-tools'))return;
  for(const name of ['alt','aria-label','placeholder']){const original=el.getAttribute(name);if(original&&dictionary[original])attrs.push({el,name,original});}
 });
 const languageButton=document.querySelector('.language-toggle');
 const themeButton=document.querySelector('.theme-toggle');
 function theme(value){
  document.documentElement.dataset.theme=value;save('portfolio-theme',value);
  const light=value==='light';themeButton.setAttribute('aria-pressed',String(light));
  themeButton.setAttribute('aria-label',window.t(light?'Passer en mode sombre':'Passer en mode clair'));
  themeButton.querySelector('span').textContent=window.t(light?'Sombre':'Clair');
  document.querySelector('meta[name="theme-color"]').content=light?'#f2efe7':'#151515';
 }
 window.setPortfolioLanguage=lang=>{
  window.portfolioLang=lang;document.documentElement.lang=lang;save('portfolio-language',lang);
  for(const {node,original,key} of texts)if(node.isConnected)node.textContent=original.replace(key,lang==='en'?dictionary[key]:key);
  for(const {el,name,original} of attrs)el.setAttribute(name,lang==='en'?dictionary[original]:original);
  languageButton.textContent=lang==='en'?'FR':'EN';languageButton.setAttribute('aria-label',lang==='en'?'Passer en français':'Switch to English');
  document.querySelector('meta[property="og:locale"]').content=lang==='en'?'en_GB':'fr_FR';
  document.querySelector('meta[name="description"]').content=lang==='en'?'Dylan Rakotonarivo builds websites, business applications and automation tools. Explore his work, background and team training services.':'Dylan Rakotonarivo conçoit des sites web, des applications métier et des automatisations. Découvrez ses réalisations, son parcours et ses formations en entreprise.';
  theme(document.documentElement.dataset.theme||'dark');
  const url=new URL(location.href);if(lang==='en')url.searchParams.set('lang','en');else url.searchParams.delete('lang');history.replaceState(null,'',url);
  document.dispatchEvent(new CustomEvent('portfolio:language'));
  requestAnimationFrame(()=>window.ScrollTrigger?.refresh());
 };
 languageButton.addEventListener('click',()=>window.setPortfolioLanguage(window.portfolioLang==='fr'?'en':'fr'));
 themeButton.addEventListener('click',()=>theme(document.documentElement.dataset.theme==='light'?'dark':'light'));
 window.setPortfolioLanguage(window.portfolioLang);
})();
