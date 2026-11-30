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
 const pricing=window.PORTFOLIO_PRICING;
 const packNames={presence:['Essentiel','Complet','Sur mesure'],digital:['Un processus','Un service','Plusieurs services'],automation:['Une tâche','Un flux complet','Agents IA'],training:['Deux heures','Une demi-journée','Une journée'],advisory:['Diagnostic','Un mois','Trois mois']};
 let estimate='';
 const money=v=>window.formatPrice(v,window.portfolioLang,'MGA',pricing.rate);
 function renderPrices(){document.querySelectorAll('[data-price]').forEach(el=>{const [k,i]=el.dataset.price.split(':');el.textContent=money(pricing.services[k].packs[i]);});}
 function renderEstimateNote(){const p=document.querySelector('.wizard-estimate');p.hidden=!estimate;if(estimate){const [s,i]=estimate.split(':');p.textContent=t('Votre choix :')+' '+t(packNames[s][i])+', '+t('à partir de')+' '+money(pricing.services[s].packs[i]);}}
 document.addEventListener('portfolio:language',()=>{renderPrices();renderEstimateNote();});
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
  showStep(1);window.scrollToTarget('#contact',70);
  form.querySelector('#project-brief').focus({preventScroll:true});
 }
 document.querySelectorAll('[data-service]').forEach(button=>button.addEventListener('click',()=>start(button.dataset.service,button.dataset.pack)));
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
  finally{pending=false;submit.disabled=false;submit.removeAttribute('aria-busy');submit.firstChild.textContent=t('Envoyer ma demande');}
 });
 form.querySelector('.wizard-reset').addEventListener('click',()=>{form.reset();estimate='';renderEstimateNote();requestId=crypto.randomUUID();lastPayload=null;form.querySelector('.wizard-success').hidden=true;form.querySelector('.wizard-actions').hidden=false;form.querySelector('.wizard-progress').hidden=false;showStep(0,true)});
 document.addEventListener('portfolio:language',()=>{form.querySelector('.wizard-step-label').textContent=t(stepNames[step]);});
 renderPrices();showStep(0);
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
 // The assistant stays one click away on the whole page.
 const launcher=document.querySelector('.chat-launcher'),panel=document.querySelector('.chat-panel');
 const setChat=open=>{panel.hidden=!open;launcher.setAttribute('aria-expanded',String(open));launcher.classList.toggle('open',open);if(open)input.focus({preventScroll:true});else launcher.focus({preventScroll:true});};
 launcher.addEventListener('click',()=>setChat(panel.hidden));
 document.querySelector('.chat-close').addEventListener('click',()=>setChat(false));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)setChat(false);});
})();
