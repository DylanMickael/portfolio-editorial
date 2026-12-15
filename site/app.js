/* Shared behaviour, ported from the Lemuria landing script. Content lives in the HTML (rendered at build time). */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=typeof gsap!=='undefined';

/* theme */
const th=$('#th');if(th)th.onclick=()=>{const dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;root.dataset.theme=dark?'light':'dark';localStorage.setItem('dr-theme',root.dataset.theme)};

/* language menu: remembers the choice */
const lg=$('.lang');
if(lg){const b=lg.querySelector('button');
 const set=o=>{lg.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
 b.onclick=e=>{e.stopPropagation();set(!lg.classList.contains('open'))};
 document.addEventListener('click',e=>{if(!lg.contains(e.target))set(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
 $$('a[hreflang]',lg).forEach(a=>a.addEventListener('click',()=>localStorage.setItem('dr-lang',a.hreflang)))}

/* mobile menu */
const mb=$('#mb'),mn=$('#mnav');
if(mb&&mn){mb.onclick=()=>{const o=!mn.classList.contains('open');mn.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mn.inert=!o};mn.inert=true}

/* header: border after scroll, hides when going down */
let lastY=0;const hd=$('#hd');
if(hd)addEventListener('scroll',()=>{const y=scrollY,dy=y-lastY;hd.classList.toggle('sc',y>8);if(mn&&mn.classList.contains('open')){lastY=y;return}if(y<200)hd.classList.remove('hide');else if(dy>2)hd.classList.add('hide');else if(dy<-4)hd.classList.remove('hide');lastY=y},{passive:true});

/* toast + copy buttons */
const toast=msg=>{let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');document.body.append(t)}t.textContent=msg;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2200)};
window.drToast=toast;
document.addEventListener('click',async e=>{const c=e.target.closest('[data-copy]');if(!c)return;
 try{await navigator.clipboard.writeText(c.dataset.copy);c.classList.add('ok');toast(c.dataset.done||'OK');setTimeout(()=>c.classList.remove('ok'),1600)}catch{toast(c.dataset.copy)}});

/* sticky steps: pane follows the active step */
const steps=$$('.step[data-i]');let cur=-1;
function showStep(i){if(i===cur)return;cur=i;const s=steps[i];if(!s)return;
 $$('#mkav img').forEach((im,j)=>im.classList.toggle('on',j===i));steps.forEach((x,j)=>x.classList.toggle('on',j===i));
 const pn=$('.mk-pane');if(!pn)return;pn.style.setProperty('--mk-bg',s.dataset.bg);pn.style.setProperty('--mk-glow',s.dataset.glow);
 $('#mkchat').innerHTML=`<div class="q sw"></div><div class="a sw" style="animation-delay:.14s"><svg><use href="#ck"/></svg><span></span></div>`;
 $('#mkchat .q').textContent=s.dataset.q;$('#mkchat .a span').textContent=s.dataset.a}
if(steps.length)showStep(0);

/* segmented day view: both states are in the HTML, the button swaps them */
const seg=$('#seg');
function showDay(v,anim){if(!seg)return;const bs=$$('button',seg);bs.forEach((b,i)=>b.setAttribute('aria-selected',i===v));
 $$('[data-day]').forEach(p=>p.hidden=+p.dataset.day!==v);
 const b=bs[v],th2=$('#segth');th2.style.width=b.offsetWidth+'px';th2.style.transform=`translateX(${b.offsetLeft-4}px)`;
 if(anim&&hasG&&!RM){gsap.from(`[data-day="${v}"] .r`,{y:14,opacity:0,stagger:.05,duration:.5,ease:'power3.out'});gsap.from(`.tot[data-day="${v}"]`,{y:20,opacity:0,duration:.6,ease:'power3.out'})}}
const daySel=()=>seg?$$('button',seg).findIndex(b=>b.getAttribute('aria-selected')==='true'):0;
if(seg){seg.onclick=e=>{const b=e.target.closest('button');if(b)showDay(+b.dataset.v,true)};showDay(0,false);addEventListener('resize',()=>showDay(daySel(),false))}

/* pick (single choice) */
$$('.pick:not([role=radiogroup])').forEach(p=>p.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;$$('button',p).forEach(x=>x.setAttribute('aria-pressed',x===b));p.dispatchEvent(new CustomEvent('pick',{detail:b.dataset.v}))}));

/* faq: one open at a time, height animated */
$$('.faqs').forEach(list=>$$('details',list).forEach(d=>d.querySelector('summary').addEventListener('click',e=>{
 if(!hasG||RM)return;e.preventDefault();const a=d.querySelector('.ans');
 if(d.open){gsap.to(a,{height:0,duration:.35,ease:'power2.inOut',onComplete:()=>{d.open=false;a.style.height=''}});return}
 $$('details[open]',list).forEach(o=>{if(o!==d){const oa=o.querySelector('.ans');gsap.to(oa,{height:0,duration:.35,ease:'power2.inOut',onComplete:()=>{o.open=false;oa.style.height=''}})}});
 d.open=true;gsap.from(a,{height:0,duration:.45,ease:'power3.out',clearProps:'height'})})));

/* smooth scroll + motion (Lemuria) */
if(hasG){
 const plugins=[ScrollTrigger];if(typeof SplitText!=='undefined')plugins.push(SplitText);gsap.registerPlugin(...plugins);
 if(typeof Lenis!=='undefined'&&!RM){const lenis=new Lenis({lerp:.09,anchors:{offset:-72}});window.lenis=lenis;lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
 steps.forEach((s,i)=>ScrollTrigger.create({trigger:s,start:'top 55%',end:'bottom 55%',onToggle:x=>x.isActive&&showStep(i)}));
 const mm=gsap.matchMedia();
 mm.add({ok:'(prefers-reduced-motion: no-preference)',desk:'(min-width: 1061px)'},ctx=>{
  const {ok,desk}=ctx.conditions;if(!ok)return;
  if(typeof SplitText!=='undefined')$$('[data-split]').forEach(el=>SplitText.create(el,{type:'lines',mask:'lines',linesClass:'ln',autoSplit:true,onSplit:s=>gsap.from(s.lines,{yPercent:110,duration:1.1,stagger:.09,ease:'power4.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}})}));
  gsap.from('[data-up]',{y:22,opacity:0,duration:.9,stagger:.08,ease:'power3.out',delay:.3});
  if($('#heroFrame'))gsap.fromTo('#heroFrame',{rotateX:16,scale:.88,y:40},{rotateX:0,scale:1,y:0,ease:'none',scrollTrigger:{trigger:'.stage',start:'top 95%',end:'top 15%',scrub:true}});
  if($('#appr'))gsap.from('#appr',{y:40,opacity:0,duration:1,ease:'power3.out',delay:1.2,onComplete:()=>gsap.delayedCall(1.8,()=>{const b=$('#ok');if(!b)return;b.textContent=b.dataset.done;gsap.fromTo(b,{scale:.9},{scale:1,duration:.45,ease:'back.out(3)'})})});
  if($('#mq')){const mq=gsap.to('#mq',{xPercent:-50,repeat:-1,duration:40,ease:'none'});
   ScrollTrigger.create({onUpdate:s=>{const v=Math.min(Math.abs(s.getVelocity())/300,5);gsap.to(mq,{timeScale:1+v,duration:.2,overwrite:true,onComplete:()=>gsap.to(mq,{timeScale:1,duration:1.2})})}})}
  if(typeof SplitText!=='undefined')$$('[data-scrub]').forEach(el=>SplitText.create(el,{type:'words',autoSplit:true,onSplit:s=>gsap.fromTo(s.words,{opacity:.14},{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:el.closest('section'),start:'top 72%',end:'bottom 62%',scrub:true}})}));
  if(desk&&$('#hzt')){const t=$('#hzt');gsap.to(t,{x:()=>-(t.scrollWidth-innerWidth),ease:'none',scrollTrigger:{trigger:t.closest('.hz'),start:'top top',end:()=>'+='+(t.scrollWidth-innerWidth),pin:true,scrub:1,invalidateOnRefresh:true}})}
  $$('.loc .it').forEach(r=>gsap.timeline({scrollTrigger:{trigger:r,start:'top 88%',once:true}}).fromTo(r,{'--s':0},{'--s':1,duration:1.1,ease:'power3.inOut'}).from(r.children,{y:26,opacity:0,stagger:.08,duration:.8,ease:'power3.out'},'<.2'));
  $$('.ctl-g').forEach(g=>gsap.from($$('.row, .log li',g),{y:16,opacity:0,stagger:.05,duration:.6,ease:'power3.out',scrollTrigger:{trigger:g,start:'top 80%',once:true}}));
  $$('[data-count]').forEach(b=>{const n=+b.dataset.count,o={v:0},unit=b.querySelector('small')?.outerHTML||'',loc=root.lang==='en'?'en-US':'fr-FR',step=n>=100000?10000:1,fmt=v=>(Math.round(v/step)*step).toLocaleString(loc).replace(/[  ]/g,' ');
   gsap.to(o,{v:n,duration:1.6,ease:'power2.out',scrollTrigger:{trigger:b,start:'top 90%',once:true},onUpdate:()=>{b.innerHTML=fmt(o.v)+unit}})});
  $$('.pr').forEach(p=>gsap.from($$('.plan',p),{y:30,opacity:0,stagger:.1,duration:.9,ease:'power3.out',scrollTrigger:{trigger:p,start:'top 82%',once:true}}));
  $$('.cards').forEach(c=>gsap.from(c.children,{y:24,opacity:0,stagger:.07,duration:.8,ease:'power3.out',scrollTrigger:{trigger:c,start:'top 85%',once:true}}));
  if($('#big'))gsap.fromTo('#big',{yPercent:45,opacity:.15},{yPercent:0,opacity:1,ease:'none',scrollTrigger:{trigger:'.end',start:'top 75%',end:'bottom bottom',scrub:true}});
 });
 document.fonts&&document.fonts.ready.then(()=>{showDay(daySel(),false);ScrollTrigger.refresh()});
}

/* shop shelves filter */
const sv=$('#shelves');
if(sv)sv.addEventListener('pick',e=>{$$('[data-shelf]').forEach(s=>s.hidden=!!e.detail&&s.dataset.shelf!==e.detail);if(hasG)ScrollTrigger.refresh()});
if(sv&&location.hash){const b=$(`button[data-v="${location.hash.slice(1)}"]`,sv);if(b)b.click()}

/* product buy box: price and label follow the chosen option */
$$('.buyf').forEach(f=>f.addEventListener('change',()=>{const r=f.querySelector('input[name=item]:checked');if(!r)return;const lb=r.closest('label');f.querySelector('[data-buy]').textContent=r.dataset.cta;const em=lb.querySelector('em').textContent;const b=f.querySelector('[data-price]');b.firstChild.textContent=em}));
/* v4: carousels and mobile buy bar */
document.querySelectorAll('.car').forEach(c=>{const t=c.querySelector('.car-t');c.querySelectorAll('[data-car]').forEach(b=>b.onclick=()=>{const w=t.querySelector('.car-i');t.scrollBy({left:+b.dataset.car*(w?w.offsetWidth+18:300),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})});
{const bar=document.querySelector('.buybar'),box=document.querySelector('.buy'),ft=document.querySelector('footer');if(bar&&box&&'IntersectionObserver' in window){const seen=new Map();new IntersectionObserver(es=>{es.forEach(e=>seen.set(e.target,e.isIntersecting));bar.classList.toggle('on',![...seen.values()].some(Boolean))}).observe(box);if(ft)new IntersectionObserver(es=>{es.forEach(e=>seen.set(e.target,e.isIntersecting));bar.classList.toggle('on',![...seen.values()].some(Boolean))}).observe(ft)}}
document.querySelectorAll('.buyf').forEach(f=>f.addEventListener('change',()=>{const r=f.querySelector('input[name=item]:checked'),bb=f.querySelector('.buybar');if(!r||!bb)return;bb.querySelector('b').textContent=r.closest('label').querySelector('em').textContent;bb.querySelector('button').textContent=r.dataset.cta}));
/* ===== v5 ===== */
/* launch banner: dismiss once */
{const x=$('#banx');if(x)x.onclick=()=>{root.classList.remove('has-ban');try{localStorage.setItem('dr-ban','1')}catch(e){}}}
/* services: sticky scroll, the frame follows the item in the middle of the screen */
{const items=$$('.vs-i'),imgs=$$('.vs-im img'),u=$('#vsu');
 const on=i=>{items.forEach((x,j)=>x.classList.toggle('on',j===i));imgs.forEach((x,j)=>x.classList.toggle('on',j===i));if(u&&imgs[i])u.textContent=imgs[i].dataset.u||''};
 if(items.length){on(0);if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)on(+e.target.dataset.i)}),{rootMargin:'-45% 0px -45% 0px'});items.forEach(x=>io.observe(x))}}}
/* works: carousel arrows + expandable dialogs */
{const tr=$('#vat');$$('[data-va]').forEach(b=>b.onclick=()=>{const c=tr&&tr.querySelector('.va-c');if(tr)tr.scrollBy({left:+b.dataset.va*(c?c.offsetWidth+18:320),behavior:RM?'auto':'smooth'})});
 $$('.va-c').forEach(c=>c.onclick=()=>{const d=document.getElementById(c.dataset.dlg);if(!d||!d.showModal)return;d.showModal();if(window.lenis)window.lenis.stop()});
 $$('dialog.vd').forEach(d=>{d.addEventListener('close',()=>{if(window.lenis)window.lenis.start()});d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()})})}
/* magic cards: the border light follows the pointer */
$$('.mc').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));
/* timeline: the line fills with scroll, steps light up as they pass */
{const tls=$$('.vtl');
 const upd=()=>{const mid=innerHeight*.62;tls.forEach(tl=>{if(tl.hidden)return;const r=tl.getBoundingClientRect();const p=Math.min(1,Math.max(0,(mid-r.top)/r.height));tl.style.setProperty('--p',RM?1:p);$$('li',tl).forEach(li=>li.classList.toggle('on',RM||li.getBoundingClientRect().top<mid))})};
 if(tls.length){addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);const sg=$('#seg');if(sg)sg.addEventListener('click',()=>requestAnimationFrame(upd));upd()}}
