(() => {
 const t=s=>window.t(s);
 const endpoint=window.PORTFOLIO_API;
 async function api(body){
  const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,locale:window.portfolioLang}),signal:AbortSignal.timeout(30000)});
  const data=await r.json();if(!r.ok){const error=new Error(data.error||'request_failed');error.status=r.status;throw error;}return data;
 }
 window.portfolioApi=api;
 const pricing=window.PORTFOLIO_PRICING;
 const money=(v,cur='EUR')=>window.formatPrice(v,window.portfolioLang,cur,pricing.rate);
 function renderPrices(){document.querySelectorAll('[data-price]').forEach(el=>{const [k,i]=el.dataset.price.split(':');el.textContent=money(pricing.services[k].packs[i],el.dataset.cur);});}
 function renderOffers(){document.querySelectorAll('[data-eur]').forEach(el=>{const v=+el.dataset.eur;el.textContent=el.dataset.cur==='MGA'?money(Math.round(v*pricing.rate/1000)*1000,'MGA'):(window.portfolioLang==='fr'?v+' €':'€'+v);});}
 document.addEventListener('portfolio:language',()=>{renderPrices();renderOffers();});renderPrices();renderOffers();
 const orderRef=id=>'CMD-'+id.replace(/-/g,'').slice(0,6).toUpperCase();
 // Catalogue filters: plain list without JS, chips with it.
 document.querySelectorAll('[data-filters]').forEach(box=>{
  const cards=[...document.querySelectorAll('.auto-catalogue .auto-card')],state={metiers:'',outils:''},count=box.querySelector('.filter-count'),empty=document.querySelector('.filter-empty');
  const apply=()=>{let n=0;cards.forEach(c=>{const ok=Object.keys(state).every(k=>!state[k]||c.dataset[k].split(' ').includes(state[k]));c.hidden=!ok;if(ok)n++;});count.textContent=n+' '+t(n>1?'automatisations':'automatisation');empty.hidden=n>0;};
  box.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;state[b.dataset.filter]=b.dataset.value;box.querySelectorAll(`.chip[data-filter="${b.dataset.filter}"]`).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));apply();});
  document.addEventListener('portfolio:language',apply);apply();
 });
 // Category tabs: show the cards of one need. All cards stay visible without JS.
 document.querySelectorAll('[data-tabs]').forEach(box=>{
  const grid=document.getElementById(box.dataset.tabs);if(!grid)return;
  box.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;box.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));grid.querySelectorAll('[data-need]').forEach(c=>{c.hidden=!!b.dataset.tab&&c.dataset.need!==b.dataset.tab;});});
 });
 // Order page: /commande/?offre=<slug>&formule=<modele|cle-en-main|guide>. Sends the same enquiry as the quote form, with a CMD- reference.
 const order=document.querySelector('.order-form');
 if(order){
  const offers=window.PORTFOLIO_OFFERS,query=new URLSearchParams(location.search),slug=query.get('offre'),offer=Object.hasOwn(offers,slug||'')?offers[slug]:null;
  if(offer){
   const main=document.querySelector('.order-main'),success=main.querySelector('.order-success'),error=order.querySelector('.order-error'),submit=order.querySelector('[type=submit]'),root=document.documentElement.dataset.root||'';
   const keys=Object.keys(offer.prices),names={modele:'Modèle seul','cle-en-main':'Clé en main',guide:'Guide PDF'};
   let formula=keys.includes(query.get('formule'))?query.get('formule'):keys[keys.length-1],requestId=crypto.randomUUID(),pending=false,lastPayload=null;
   document.querySelector('.order-pick').hidden=true;main.hidden=false;
   const euro=v=>`<strong data-eur="${v}"></strong><small data-eur="${v}" data-cur="MGA"></small>`;
   const render=()=>{
    main.querySelector('.order-product').textContent=t(offer.name);
    main.querySelectorAll('.formula-choice').forEach(l=>{const r=l.querySelector('input'),on=keys.includes(r.value);l.hidden=!on;r.checked=r.value===formula;if(on)l.querySelector('.formula-price').innerHTML=euro(offer.prices[r.value]);});
    main.querySelector('.order-formulas').hidden=keys.length<2;
    main.querySelector('.order-total').innerHTML=euro(offer.prices[formula]);
    main.querySelector('.order-back').href=root+offer.page;
    renderOffers();
   };
   main.querySelector('.order-formulas').addEventListener('change',e=>{formula=e.target.value;const u=new URL(location.href);u.searchParams.set('formule',formula);history.replaceState(null,'',u);render();});
   document.addEventListener('portfolio:language',render);render();
   order.addEventListener('submit',async e=>{
    e.preventDefault();if(pending)return;if(!order.checkValidity()){order.reportValidity();return;}
    const f=new FormData(order),v=offer.prices[formula],ariary=Math.round(v*pricing.rate/1000)*1000,price=`${v} € (${window.formatPrice(ariary,'fr')})`;
    const payload={name:f.get('name'),email:f.get('email'),service:offer.service,phone:f.get('phone'),website:f.get('website')};
    const brief=`Commande : ${offer.name} — ${names[formula]} — ${price} — Pays : ${f.get('country')}`;
    const fingerprint=JSON.stringify([payload,brief]);if(lastPayload&&lastPayload!==fingerprint)requestId=crypto.randomUUID();lastPayload=fingerprint;
    pending=true;submit.disabled=true;submit.setAttribute('aria-busy','true');submit.textContent=t('Envoi en cours…');error.hidden=true;
    try{
     const ref=orderRef(requestId),data=await api({action:'enquiry',requestId,...payload,brief:`Réf. ${ref} — ${brief}`});
     if(!data.ok)throw Error('not_saved');
     order.hidden=true;main.querySelector('.order-formulas').disabled=true;
     success.querySelector('.order-ref').textContent=`${t('Votre référence :')} ${ref} — ${t('indiquez-la en motif de paiement.')}`;
     success.querySelector('.order-amount').textContent=`${t('Montant à payer :')} ${window.portfolioLang==='fr'?v+' €':'€'+v} (${money(ariary,'MGA')})`;
     const card=success.querySelector('.order-card');if(offer.checkout&&(formula==='modele'||formula==='guide')){card.href=offer.checkout;card.hidden=false;}
     success.querySelector('.order-proof').href='https://wa.me/261328040860?text='+encodeURIComponent(`Bonjour, voici la preuve de paiement de la commande ${ref}.`);
     success.hidden=false;const h=success.querySelector('h2');h.focus();
    }catch(err){error.textContent=t(err.status===429?'Trop de demandes rapprochées. Réessayez dans quelques minutes.':'Votre demande n’a pas pu être enregistrée. Réessayez ou écrivez-moi par e-mail.');error.hidden=false;}
    finally{pending=false;submit.disabled=false;submit.removeAttribute('aria-busy');submit.textContent=t('Valider la commande');}
   });
  }
 }

 const form=document.querySelector('.project-wizard');
 if(!form)return;
 const panels=[...form.querySelectorAll('.wizard-step')];
 const next=form.querySelector('.wizard-next'),back=form.querySelector('.wizard-back'),submit=form.querySelector('.wizard-submit'),error=form.querySelector('.wizard-error');
 const packNames=window.PORTFOLIO_PACKS;
 let estimate='';
 function renderEstimateNote(){const p=document.querySelector('.wizard-estimate');p.hidden=!estimate;if(estimate){const [s,i]=estimate.split(':');p.textContent=t('Votre choix :')+' '+t(packNames[s][i])+', '+t('à partir de')+' '+money(pricing.services[s].packs[i])+' ('+money(pricing.services[s].packs[i],'MGA')+')';}}
 document.addEventListener('portfolio:language',renderEstimateNote);
 const stepNames=['Votre besoin','Le contexte','Vos coordonnées'];let step=0,requestId=crypto.randomUUID(),pending=false,lastPayload=null;
 function showStep(value,focus=false){
  step=value;panels.forEach((panel,i)=>panel.hidden=i!==step);back.hidden=step===0;next.hidden=step===2;submit.hidden=step!==2;
  form.querySelector('.wizard-step-label').textContent=t(stepNames[step]);form.querySelector('.wizard-counter').textContent=`${step+1} / 3`;error.hidden=true;error.textContent='';form.querySelector('.wizard-bar').style.transform=`scaleX(${(step+1)/3})`;
  if(focus){const target=panels[step].querySelector('input,textarea,legend');target?.focus();}
 }
 function valid(){
  if(step===0&&!form.querySelector('[name=service]:checked')){error.textContent=t('Choisissez un besoin pour continuer.');error.hidden=false;return false;}
  for(const field of panels[step].querySelectorAll('input,textarea,select'))if(!field.checkValidity()){field.reportValidity();return false;}
  return true;
 }
 next.addEventListener('click',()=>{if(valid())showStep(step+1,true)});back.addEventListener('click',()=>showStep(step-1,true));
 function start(service,pack){
  if(pending)return;
  if(!form.querySelector('.wizard-success').hidden){form.reset();requestId=crypto.randomUUID();lastPayload=null;}
  estimate=pack===undefined?'':service+':'+pack;
  form.querySelector(`[name=service][value=${service}]`).checked=true;renderEstimateNote();
  form.querySelector('.wizard-success').hidden=true;form.querySelector('.wizard-actions').hidden=false;form.querySelector('.wizard-progress').hidden=false;
  showStep(1);
 }
 form.addEventListener('change',e=>{if(e.target.name==='service'&&estimate&&estimate.split(':')[0]!==e.target.value){estimate='';renderEstimateNote();}});
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(step<2){if(valid())showStep(step+1,true);return;}if(pending||!valid())return;
  const f=new FormData(form);const payload={name:f.get('name'),email:f.get('email'),service:f.get('service'),brief:f.get('brief'),timeline:f.get('timeline'),budget:f.get('budget'),organisation:f.get('organisation'),phone:f.get('phone'),estimate,website:f.get('website')};const fingerprint=JSON.stringify(payload);if(lastPayload&&lastPayload!==fingerprint)requestId=crypto.randomUUID();lastPayload=fingerprint;pending=true;submit.disabled=true;submit.setAttribute('aria-busy','true');submit.firstChild.textContent=t('Envoi en cours…');error.hidden=true;
  try{
   const ref=orderRef(requestId);const data=await api({action:'enquiry',requestId,...payload,brief:`Réf. ${ref} — ${payload.brief||''}`});
   if(!data.ok)throw Error('not_saved');
   panels.forEach(p=>p.hidden=true);form.querySelector('.wizard-actions').hidden=true;form.querySelector('.wizard-progress').hidden=true;
   const success=form.querySelector('.wizard-success');let refEl=success.querySelector('.order-ref');if(!refEl){refEl=document.createElement('p');refEl.className='order-ref';success.querySelector('h2').after(refEl);}refEl.textContent=`${t('Votre référence :')} ${ref} — ${t('indiquez-la en motif de paiement.')}`;success.hidden=false;success.querySelector('h2').tabIndex=-1;success.querySelector('h2').focus();
  }catch(e){error.textContent=t(e.status===429?'Trop de demandes rapprochées. Réessayez dans quelques minutes.':'Votre demande n’a pas pu être enregistrée. Réessayez ou écrivez-moi par e-mail.');error.hidden=false;}
  finally{pending=false;submit.disabled=false;submit.removeAttribute('aria-busy');submit.firstChild.textContent=t('Envoyer ma demande');}
 });
 form.querySelector('.wizard-reset').addEventListener('click',()=>{form.reset();estimate='';renderEstimateNote();requestId=crypto.randomUUID();lastPayload=null;form.querySelector('.wizard-success').hidden=true;form.querySelector('.wizard-actions').hidden=false;form.querySelector('.wizard-progress').hidden=false;showStep(0,true)});
 document.addEventListener('portfolio:language',()=>{form.querySelector('.wizard-step-label').textContent=t(stepNames[step]);});
 showStep(0);
 // A service page opens the form on its own service and pack.
 const query=new URLSearchParams(location.search),asked=query.get('service'),pack=query.get('pack');
 if(Object.hasOwn(packNames,asked||''))start(asked,/^[0-2]$/.test(pack||'')?pack:undefined);
 // An order link (?offre=…&sujet=…) prefills the message with what was ordered.
 if(asked&&query.get('offre')&&query.get('sujet')&&Object.hasOwn(packNames,asked)){form.querySelector('#project-brief').value=query.get('sujet').slice(0,300);}
})();
