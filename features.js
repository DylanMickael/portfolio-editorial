(() => {
 const t=s=>window.t(s);
 const endpoint=window.PORTFOLIO_API;
 async function api(body){
  const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,locale:window.portfolioLang}),signal:AbortSignal.timeout(30000)});
  const data=await r.json();if(!r.ok){const error=new Error(data.error||'request_failed');error.status=r.status;throw error;}return data;
 }
 const form=document.querySelector('.project-wizard');
 const panels=[...form.querySelectorAll('.wizard-step')];
 const next=form.querySelector('.wizard-next'),back=form.querySelector('.wizard-back'),submit=form.querySelector('.wizard-submit'),error=form.querySelector('.wizard-error');
 const pricing=window.PORTFOLIO_PRICING,format=window.formatRange;
 const scopeNames={presence:['Essentiel, jusqu’à 5 pages','Complet, jusqu’à 12 pages','Sur mesure, catalogue ou espace dédié'],digital:['Un processus à outiller','Un service entier','Plusieurs services reliés'],automation:['Une tâche répétitive','Un flux complet','Des agents IA supervisés'],training:['Une demi-journée','Une journée','Un parcours en trois sessions'],advisory:['Un diagnostic','Une feuille de route chiffrée','Un suivi mensuel']};
 let currency='MGA',estimate='';
 const est=document.querySelector('.estimator-form');
 const pick=n=>est.querySelector(`[name=${n}]:checked`).value;
 const current=()=>{const s=pick('est-service'),i=+pick('est-scope');return {s,i,range:pricing.services[s].scopes[i],monthly:pricing.services[s].monthly===i};};
 const show=(range,cur,monthly)=>format(range,window.portfolioLang,cur,pricing.rate)+(monthly?' '+t('par mois'):'');
 function renderEstimate(){
  const {s,range,monthly}=current();
  est.querySelectorAll('.est-scopes span').forEach((el,k)=>el.textContent=t(scopeNames[s][k]));
  est.querySelector('.est-value').textContent=show(range,currency,monthly);
  est.querySelector('.est-other').textContent=t('soit environ')+' '+show(range,currency==='MGA'?'EUR':'MGA',monthly);
  const b=est.querySelector('.est-currency');b.textContent=t(currency==='MGA'?'Voir en euros':'Voir en ariary');b.setAttribute('aria-label',t(currency==='MGA'?'Afficher les prix en euros':'Afficher les prix en ariary'));
 }
 function renderPrices(){document.querySelectorAll('[data-price]').forEach(el=>{const r=window.fullRange(pricing.services[el.dataset.price].scopes);el.querySelector('strong').textContent=format(r,window.portfolioLang,'MGA',pricing.rate);el.querySelector('small').textContent=t('soit environ')+' '+format(r,window.portfolioLang,'EUR',pricing.rate);});}
 function renderEstimateNote(){const p=document.querySelector('.wizard-estimate');p.hidden=!estimate;if(estimate){const [s,i]=estimate.split(':');p.textContent=t('Votre estimation :')+' '+t(scopeNames[s][i])+', '+show(pricing.services[s].scopes[i],currency,pricing.services[s].monthly===+i);}}
 est.addEventListener('submit',e=>e.preventDefault());
 est.addEventListener('change',renderEstimate);
 est.querySelector('.est-currency').addEventListener('click',()=>{currency=currency==='MGA'?'EUR':'MGA';renderEstimate();renderEstimateNote();});
 document.addEventListener('portfolio:language',()=>{renderEstimate();renderPrices();renderEstimateNote();});
 const stepNames=['Votre besoin','Le contexte','Vos coordonnées'];let step=0,requestId=crypto.randomUUID(),pending=false,lastPayload=null;
 function showStep(value,focus=false){
  step=value;panels.forEach((panel,i)=>panel.hidden=i!==step);back.hidden=step===0;next.hidden=step===2;submit.hidden=step!==2;
  form.querySelector('.wizard-step-label').textContent=t(stepNames[step]);form.querySelector('.wizard-counter').textContent=`${step+1} / 3`;error.hidden=true;
  if(focus){const target=panels[step].querySelector('input,textarea,legend');target?.focus();}
 }
 function valid(){
  if(step===0&&!form.querySelector('[name=service]:checked')){error.textContent=t('Choisissez un accompagnement pour continuer.');error.hidden=false;return false;}
  for(const field of panels[step].querySelectorAll('input,textarea,select'))if(!field.checkValidity()){field.reportValidity();return false;}
  return true;
 }
 next.addEventListener('click',()=>{if(valid())showStep(step+1,true)});back.addEventListener('click',()=>showStep(step-1,true));
 function start(service,keepEstimate){
  if(pending)return;
  if(!keepEstimate&&estimate&&estimate.split(':')[0]!==service)estimate='';
  if(!form.querySelector('.wizard-success').hidden){form.reset();requestId=crypto.randomUUID();lastPayload=null;}
  form.querySelector(`[name=service][value=${service}]`).checked=true;renderEstimateNote();
  form.querySelector('.wizard-success').hidden=true;form.querySelector('.wizard-actions').hidden=false;form.querySelector('.wizard-progress').hidden=false;
  showStep(1);form.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  form.querySelector('#project-brief').focus({preventScroll:true});
 }
 document.querySelectorAll('[data-service]').forEach(button=>button.addEventListener('click',()=>start(button.dataset.service)));
 est.querySelector('.est-send').addEventListener('click',()=>{const {s,i}=current();estimate=s+':'+i;start(s,true);});
 form.addEventListener('change',e=>{if(e.target.name==='service'&&estimate&&estimate.split(':')[0]!==e.target.value){estimate='';renderEstimateNote();}});
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(step<2){if(valid())showStep(step+1,true);return;}if(pending||!valid())return;
  const f=new FormData(form);const payload={name:f.get('name'),email:f.get('email'),service:f.get('service'),brief:f.get('brief'),timeline:f.get('timeline'),budget:f.get('budget'),organisation:f.get('organisation'),phone:f.get('phone'),estimate,website:f.get('website')};const fingerprint=JSON.stringify(payload);if(lastPayload&&lastPayload!==fingerprint)requestId=crypto.randomUUID();lastPayload=fingerprint;pending=true;submit.disabled=true;submit.setAttribute('aria-busy','true');submit.firstChild.textContent=t('Envoi en cours…');error.hidden=true;
  try{
   const data=await api({action:'enquiry',requestId,...payload});
   if(!data.ok)throw Error('not_saved');
   panels.forEach(p=>p.hidden=true);form.querySelector('.wizard-actions').hidden=true;form.querySelector('.wizard-progress').hidden=true;
   const success=form.querySelector('.wizard-success');success.hidden=false;success.querySelector('h3').tabIndex=-1;success.querySelector('h3').focus();
  }catch(e){error.textContent=t(e.status===429?'Trop de demandes rapprochées. Réessayez dans quelques minutes.':'Votre demande n’a pas pu être enregistrée. Réessayez ou écrivez-moi par e-mail.');error.hidden=false;}
  finally{pending=false;submit.disabled=false;submit.removeAttribute('aria-busy');submit.firstChild.textContent=t('Envoyer mon projet')+' ';}
 });
 form.querySelector('.wizard-reset').addEventListener('click',()=>{form.reset();estimate='';renderEstimateNote();requestId=crypto.randomUUID();lastPayload=null;form.querySelector('.wizard-success').hidden=true;form.querySelector('.wizard-actions').hidden=false;form.querySelector('.wizard-progress').hidden=false;showStep(0,true)});
 document.addEventListener('portfolio:language',()=>{form.querySelector('.wizard-step-label').textContent=t(stepNames[step]);});
 renderEstimate();renderPrices();
 const chatForm=document.querySelector('.chat-form'),input=document.querySelector('#chat-question'),log=document.querySelector('.chat-messages');let busy=false;
 function message(role,text){
  const box=document.createElement('div');box.className='chat-message '+role;
  const label=document.createElement('span');label.className='chat-role';label.textContent=role==='user'?t('Votre question'):t('Réponse de l’assistant');
  const p=document.createElement('p');p.textContent=text.replace(/\*\*/g,'');box.append(label,p);log.append(box);log.scrollTop=log.scrollHeight;return box;
 }
 async function ask(question){
  if(busy||!question.trim())return;busy=true;chatForm.querySelector('button').disabled=true;
  const welcome=log.querySelector('.chat-welcome');if(welcome)welcome.remove();
  message('user',question);const waiting=message('assistant',t('Recherche dans les sources…'));input.value='';
  try{
   const data=await api({action:'chat',question});waiting.querySelector('p').textContent=data.answer.replace(/\*\*/g,'');
   if(data.sources?.length){const sources=document.createElement('div');sources.className='chat-sources';const title=document.createElement('span');title.textContent=t('Sources');sources.append(title);data.sources.forEach((source,i)=>{const a=document.createElement('a');a.href=source.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=`[${i+1}] ${source.title}`;sources.append(a)});waiting.append(sources);}
  }catch(e){waiting.querySelector('p').textContent=t(e.status===429?'Trop de demandes rapprochées. Réessayez dans quelques minutes.':'L’assistant est momentanément indisponible. Vous pouvez réessayer ou consulter les sources.');input.value=question;}
  finally{busy=false;chatForm.querySelector('button').disabled=false;log.scrollTop=log.scrollHeight;}
 }
 chatForm.addEventListener('submit',e=>{e.preventDefault();if(chatForm.reportValidity())ask(input.value.trim())});
 document.querySelectorAll('[data-question]').forEach(button=>button.addEventListener('click',()=>ask(t(button.dataset.question))));
})();
