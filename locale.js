(() => {
 const dictionary=window.PORTFOLIO_EN||{};
 const stored=k=>{try{return localStorage.getItem(k)}catch{return null}};
 const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
 window.portfolioLang=new URLSearchParams(location.search).get('lang')||stored('portfolio-language')||'fr';
 if(!['fr','en'].includes(window.portfolioLang))window.portfolioLang='fr';
 const nb=s=>s.replace(/ ([:;?!»%])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/(\d) (M Ar|Ar|€|000)/g,'$1\u00a0$2');
 window.t=s=>window.portfolioLang==='en'?(dictionary[s]||s):nb(s);
 const metaDescription=document.querySelector('meta[name="description"]').content;
 const spoken=document.querySelector('.spoken');if(spoken)spoken.dataset.source=spoken.textContent.trim();
 const titles=[...document.querySelectorAll('h1,h2')].filter(el=>!el.hasAttribute('data-split-hero'));titles.forEach(el=>el.dataset.fr=el.textContent.trim());
 const texts=[];const attrs=[];
 const walker=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
  const node=walker.currentNode;if(node.parentElement?.closest('script,style,.language-toggle,.theme-toggle,[data-price],[data-eur],.spoken,.points-caption,.chat-messages,h1,h2'))continue;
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
  document.querySelector('meta[name="theme-color"]').content=light?'#f7f6f2':'#14110e';
 }
 window.setPortfolioLanguage=lang=>{
  window.portfolioLang=lang;document.documentElement.lang=lang;save('portfolio-language',lang);
  for(const {node,original,key} of texts)if(node.isConnected)node.textContent=lang==='en'?original.replace(key,dictionary[key]):nb(original);
  for(const {el,name,original} of attrs)el.setAttribute(name,lang==='en'?dictionary[original]:original);
  if(spoken)spoken.textContent=window.t(spoken.dataset.source);
  titles.forEach(el=>el.textContent=window.t(el.dataset.fr));
  languageButton.textContent=lang==='en'?'FR':'EN';languageButton.setAttribute('aria-label',lang==='en'?'Passer en français':'Switch to English');
  document.querySelector('meta[property="og:locale"]').content=lang==='en'?'en_GB':'fr_FR';
  document.querySelector('meta[name="description"]').content=lang==='en'?(dictionary[metaDescription]||metaDescription):metaDescription;
  theme(document.documentElement.dataset.theme||'light');
  const url=new URL(location.href);if(lang==='en')url.searchParams.set('lang','en');else url.searchParams.delete('lang');history.replaceState(null,'',url);
  document.dispatchEvent(new CustomEvent('portfolio:language'));
  requestAnimationFrame(()=>window.ScrollTrigger?.refresh());
 };
 languageButton.addEventListener('click',()=>window.setPortfolioLanguage(window.portfolioLang==='fr'?'en':'fr'));
 themeButton.addEventListener('click',()=>theme(document.documentElement.dataset.theme==='light'?'dark':'light'));
 window.setPortfolioLanguage(window.portfolioLang);
})();
