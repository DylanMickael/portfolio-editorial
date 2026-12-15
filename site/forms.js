/* Quote form (/contact/) and checkout (/commande/). Same Supabase "enquiry" action as before.
   If the API is unreachable, the order still gets a reference and goes through WhatsApp. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const D=window.DR,T=D.t,API=D.api,fill=(s,o)=>s.replace(/\{(\w+)\}/g,(_,k)=>o[k]??'');
const refOf=id=>'CMD-'+id.replace(/-/g,'').slice(0,6).toUpperCase();
const uuid=()=>crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
async function send(body){const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,action:'enquiry',locale:D.lang==='en'?'en':'fr'}),signal:AbortSignal.timeout(20000)});const d=await r.json().catch(()=>({}));if(!r.ok){const e=Error(d.error||'failed');e.status=r.status;throw e}return d}
function radio(group,input){if(!group)return;group.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',group).forEach(x=>x.setAttribute('aria-checked',x===b));if(input)input.value=b.dataset.v;group.dispatchEvent(new CustomEvent('pick',{detail:b.dataset.v}))})}
function check(form){let ok=true;$$('[required]',form).forEach(el=>{const f=el.closest('.field')||el.closest('.check');f?.querySelector('.err')?.remove();let msg='';
 if(el.type==='checkbox'){if(!el.checked&&!el.closest('[hidden]'))msg=T.consent}else if(!el.value.trim())msg=T.required;else if(el.type==='email'&&!/^\S+@\S+\.\S+$/.test(el.value))msg=T.email;else if(el.minLength>0&&el.value.trim().length<el.minLength)msg=T.short;
 el.setAttribute('aria-invalid',!!msg);if(msg){ok=false;const s=document.createElement('span');s.className='err';s.textContent=msg;f?.append(s)}});
 if(!ok)$('[aria-invalid=true]',form)?.focus();return ok}

/* ---- quote form ---- */
const q=$('#quote');
if(q){const svc=$('#svc'),hid=q.service,p=new URLSearchParams(location.search);radio(svc,hid);
 const s=p.get('service');if(s){const b=$(`button[data-v="${s}"]`,svc);if(b)b.click()}
 const pk=p.get('pack');if(s&&/^[0-2]$/.test(pk||'')){q.estimate.value=`${s}:${pk}`;const note=$('#packnote');note.textContent=fill(note.dataset.tpl,{pack:+pk+1});note.hidden=false}
 let id=uuid();
 q.onsubmit=async e=>{e.preventDefault();if(!check(q))return;const f=Object.fromEntries(new FormData(q)),btn=$('[type=submit]',q),msg=$('#q-msg');btn.disabled=true;msg.hidden=true;
  try{await send({...f,requestId:id});$('#q-ref').textContent=refOf(id);q.hidden=true;$('#q-done').hidden=false;$('#q-done').scrollIntoView({block:'center'})}
  catch(err){msg.textContent=err.status===429?T.rateLimited:T.offline.split('.')[0]+'. contact@dylanrakotonarivo.com';msg.hidden=false}finally{btn.disabled=false}}}

/* ---- checkout ---- */
const dataEl=$('#co-data');if(!dataEl)return;
const C=JSON.parse(dataEl.textContent),K=C.t,KEY='dr-orders';
const store={all(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}},get(r){return this.all()[r]},put(o){const a=this.all();a[o.ref]=o;try{localStorage.setItem(KEY,JSON.stringify(a))}catch{}}};
const P=new URLSearchParams(location.search),item=C.items.find(i=>i.id===P.get('item')),ref=P.get('ref');
const show=id=>['co-empty','co-form-w','co-pay','co-done'].forEach(x=>$('#'+x).hidden=x!==id);
const step=n=>$$('#stepper li').forEach((li,i)=>{li.toggleAttribute('aria-current',i===n);if(i===n)li.setAttribute('aria-current','step');li.classList.toggle('done',i<n)});
const go=(params)=>{const u=new URL(location.href);u.search=new URLSearchParams(params).toString();history.pushState(null,'',u);route()};
addEventListener('popstate',route);
const amount=it=>`${it.eurTxt} (${it.arTxt})`;
const waLink=o=>`https://wa.me/${C.contact.whatsapp}?text=${encodeURIComponent(fill(o.payNow?T.waOrder:T.waRequest,{ref:o.ref,item:`${o.name}, ${o.option}`,amount:o.payNow?o.arTxt:''}))}`;

function route(){const p=new URLSearchParams(location.search),r=p.get('ref'),it=C.items.find(i=>i.id===p.get('item'));
 if(r&&store.get(r)){const o=store.get(r);o.state==='done'?done(o):pay(o);return}
 if(it){form(it);return}
 show('co-empty');$('#co-h').textContent=K.emptyTitle;step(0);
 const last=Object.values(store.all()).filter(o=>o.state!=='done').sort((a,b)=>b.at-a.at)[0];
 if(last){$('#co-resume').hidden=false;$('#co-resume-t').textContent=`${last.ref} · ${last.name}, ${last.option}`;$('#co-resume-a').onclick=e=>{e.preventDefault();go({ref:last.ref})}}}

let method='mvola';
function form(it){show('co-form-w');step(0);$('#co-h').textContent=K.formTitle;
 const f=$('#co-form');f.dataset.item=it.id;
 $('#c-sum').innerHTML=`<div class="li"><b></b></div><div class="li"><span>${K.option}</span><span></span></div><div class="tt"><span>${K.total}</span><b>${it.eurTxt}<small>${it.arTxt}</small></b></div>`;
 $('#c-sum .li b').textContent=it.name;$$('#c-sum .li span')[1].textContent=it.option;$('#c-change').href=it.href;
 $('#c-pay').hidden=!it.payNow;$('#c-waiver').hidden=!it.digital;
 $('#c-submit').textContent=it.payNow?fill(K.submitPay,{amount:it.arTxt}):K.submitRequest;$('#c-note').textContent=it.payNow?K.noCharge:K.requestNote}
radio($('#methods'));$('#methods')?.addEventListener('pick',e=>method=e.detail);

$('#co-form').onsubmit=async e=>{e.preventDefault();const f=e.target;if(!check(f))return;const it=C.items.find(i=>i.id===f.dataset.item),v=Object.fromEntries(new FormData(f));
 const id=uuid(),r=refOf(id),btn=$('#c-submit');btn.disabled=true;const old=btn.textContent;btn.textContent=T.sending;
 const o={ref:r,id:it.id,name:it.name,option:it.option,eurTxt:it.eurTxt,arTxt:it.arTxt,payNow:it.payNow,method:it.payNow?method:'',email:v.email,at:Date.now(),state:'pay',offline:false};
 const brief=`Réf. ${r} — Commande : ${it.name} — ${it.option} — ${it.eurTxt} (${it.arTxt}) — Paiement : ${o.method||'après date'} — Langue : ${D.lang}${v.waiver?' — Renonciation rétractation acceptée '+new Date().toISOString():''}`;
 try{await send({requestId:id,name:v.name,email:v.email,phone:v.phone,website:v.website,service:it.api,brief})}
 catch(err){if(err.status===429){const m=$('#c-msg');m.textContent=T.rateLimited;m.hidden=false;btn.disabled=false;btn.textContent=old;return}o.offline=true}
 store.put(o);btn.disabled=false;btn.textContent=old;go({ref:r})};

function pay(o){show('co-pay');step(1);$('#co-h').textContent=fill(o.payNow?K.createdTitle:K.requestTitle,{ref:o.ref});
 $('#p-ref').textContent=o.ref;$('#p-ref-c').dataset.copy=o.ref;$('#p-status').textContent=o.payNow?K.steps[1]:K.steps[0];
 $('#p-text').textContent=o.offline?T.offline:(o.payNow?K.createdText:K.requestText);
 const c=C.contact,m=o.method,rows=[];
 if(o.payNow){$('#p-mtitle').textContent=K.methods[m];$('#p-amount-meta').textContent=K.amountLabel;
  rows.push([K.amountLabel,o.arTxt,o.arTxt.replace(/\D/g,'')]);
  if(m==='mvola')rows.push([K.toLabel,c.mvola,c.mvola.replace(/\s/g,'')]);if(m==='orange')rows.push([K.toLabel,c.orange,c.orange.replace(/\s/g,'')]);
  if(m==='taptap')rows.push([K.toLabel+' · MVola',c.mvolaIntl,c.mvolaIntl.replace(/\s/g,'')],[K.toLabel+' · Orange Money',c.orangeIntl,c.orangeIntl.replace(/\s/g,'')]);
  if(m!=='bank')rows.push([K.nameLabel,C.payee,'']);
  $('#p-how').textContent={mvola:K.howMvola,orange:K.howOrange,taptap:K.howTaptap,bank:K.howBank}[m]}
 else{$('#p-mtitle').textContent=o.name;$('#p-amount-meta').textContent=o.option;rows.push([K.total,`${o.eurTxt} · ${o.arTxt}`,'']);$('#p-how').textContent=K.requestNote}
 $('#p-rows').innerHTML='';rows.forEach(([k,val,cp])=>{const d=document.createElement('div');d.className='row';d.innerHTML='<div class="tx"><span></span><b></b></div>';d.querySelector('span').textContent=k;d.querySelector('b').textContent=val;
  if(cp){const b=document.createElement('button');b.type='button';b.className='copy';b.dataset.copy=cp;b.dataset.done=T.copied;b.innerHTML='<svg aria-hidden="true"><use href="#cp"/></svg>';b.append(K.copy);d.append(b)}$('#p-rows').append(d)});
 const w=$('#p-wa');w.href=waLink(o);w.lastChild.textContent=o.payNow?K.proofCta:K.requestWa;
 $('#p-mail').href=`mailto:${c.email}?subject=${encodeURIComponent(o.ref)}&body=${encodeURIComponent(fill(o.payNow?T.waOrder:T.waRequest,{ref:o.ref,item:`${o.name}, ${o.option}`,amount:o.arTxt}))}`;
 w.onclick=()=>{o.state='done';store.put(o);setTimeout(()=>go({ref:o.ref}),400)}}

function done(o){show('co-done');step(2);$$('#stepper li').forEach(li=>li.classList.add('done'));$('#co-h').textContent=K.doneTitle;$('#d-text').textContent=`${o.ref} · ${o.name}, ${o.option}. ${o.payNow?K.doneText:K.requestText}`}
route();
})();
