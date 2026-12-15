/* Assistant: same Supabase action "chat" as before, drawn with the Lemuria chat bubbles. */
(()=>{
 const $=s=>document.querySelector(s),T=window.DR.t;
 const ask=$('#ask'),box=$('#chat'),body=$('#chatb'),form=$('#chatf');if(!ask||!box)return;
 const store={get(k,d){try{return JSON.parse(sessionStorage.getItem('dr-chat-'+k))??d}catch{return d}},set(k,v){try{sessionStorage.setItem('dr-chat-'+k,JSON.stringify(v))}catch{}}};
 let history=store.get('h',[]),busy=false;
 const open=o=>{box.classList.toggle('open',o);box.inert=!o;ask.setAttribute('aria-expanded',o);if(o)setTimeout(()=>form.q.focus(),60)};
 ask.onclick=()=>open(!box.classList.contains('open'));$('#chatx').onclick=()=>{open(false);ask.focus()};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('open')){open(false);ask.focus()}});

 // From the first portfolio: with a mouse, a field of dots wakes up around the pointer inside the chat. Never on a phone or with reduced motion.
 const field=box.querySelector('.chat-dots'),pen=field&&field.getContext('2d');
 if(pen&&matchMedia('(hover: hover) and (pointer: fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const GAP=22,REACH=130,at={x:0,y:0,tx:0,ty:0};let dots=[],w=0,h=0,inside=false,frame=0,still=0;
  const accent=()=>getComputedStyle(document.documentElement).getPropertyValue('--teal').trim()||'#f2541b',ink=()=>getComputedStyle(document.documentElement).getPropertyValue('--ink').trim()||'#15130f';
  let ca=accent(),ci=ink();
  const size=()=>{const k=Math.min(devicePixelRatio,2);w=box.clientWidth;h=box.clientHeight;field.width=w*k;field.height=h*k;pen.setTransform(k,0,0,k,0,0);dots=[];for(let y=GAP/2;y<h;y+=GAP)for(let x=GAP/2;x<w;x+=GAP)dots.push({x,y,px:x,py:y,vx:0,vy:0});ca=accent();ci=ink()};
  const draw=()=>{let moving=0;at.x+=(at.tx-at.x)*.16;at.y+=(at.ty-at.y)*.16;pen.clearRect(0,0,w,h);
   for(const d of dots){const dx=d.x-at.x,dy=d.y-at.y,far=Math.hypot(dx,dy)||1,near=inside?Math.max(0,1-far/REACH):0;
    d.vx=(d.vx+(d.x+dx/far*near*14-d.px)*.12)*.78;d.vy=(d.vy+(d.y+dy/far*near*14-d.py)*.12)*.78;d.px+=d.vx;d.py+=d.vy;moving=Math.max(moving,Math.abs(d.vx),Math.abs(d.vy));
    if(near<.02&&Math.abs(d.px-d.x)<.3&&Math.abs(d.py-d.y)<.3)continue;
    pen.globalAlpha=.12+near*.55;pen.fillStyle=near>.62?ca:ci;pen.beginPath();pen.arc(d.px,d.py,1+near*1.9,0,7);pen.fill()}
   still=moving<.02&&Math.hypot(at.tx-at.x,at.ty-at.y)<.3?still+1:0;frame=!box.classList.contains('open')||still>20?0:requestAnimationFrame(draw)};
  const wake=()=>{still=0;frame||=requestAnimationFrame(draw)};
  box.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=box.getBoundingClientRect();at.tx=e.clientX-r.left;at.ty=e.clientY-r.top;if(!inside){if(w!==box.clientWidth||h!==box.clientHeight)size();at.x=at.tx;at.y=at.ty;inside=true;field.classList.add('on')}wake()});
  box.addEventListener('pointerleave',()=>{inside=false;field.classList.remove('on');wake()});
  addEventListener('resize',()=>{w=0;inside=false});
 }
 const bubble=(role,text,links=[])=>{const d=document.createElement('div');d.className=role==='user'?'q':'a';d.textContent=text;
  if(links.length){const s=document.createElement('small');links.forEach((l,i)=>{const a=document.createElement('a');a.href=l.url;a.textContent=l.title;s.append(i?' · ':'',a)});d.append(s)}
  body.append(d);body.scrollTop=body.scrollHeight;return d};
 history.forEach(m=>bubble(m.role,m.content));if(history.length)body.querySelector('.chat-s')?.remove();
 async function send(q){q=q.trim();if(!q||busy)return;busy=true;body.querySelector('.chat-s')?.remove();bubble('user',q);const wait=bubble('assistant',T.chatWait);
  try{const r=await fetch(window.DR.api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'chat',question:q,history:history.slice(-4),locale:window.DR.lang==='en'?'en':'fr'}),signal:AbortSignal.timeout(30000)});
   const data=await r.json();if(!r.ok)throw Error(data.error);wait.remove();bubble('assistant',data.answer,(data.sources||[]).slice(0,2).map(s=>({url:s.url,title:s.title})));
   history.push({role:'user',content:q},{role:'assistant',content:data.answer});history=history.slice(-8);store.set('h',history)}
  catch{wait.textContent=T.chatError}finally{busy=false}}
 form.onsubmit=e=>{e.preventDefault();const q=form.q.value;form.q.value='';send(q)};
 body.addEventListener('click',e=>{const b=e.target.closest('.chat-s button');if(b)send(b.textContent)});
})();
