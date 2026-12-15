/* Assistant: same Supabase action "chat" as before, drawn with the Lemuria chat bubbles. */
(()=>{
 const $=s=>document.querySelector(s),T=window.DR.t;
 const ask=$('#ask'),box=$('#chat'),body=$('#chatb'),form=$('#chatf');if(!ask||!box)return;
 const store={get(k,d){try{return JSON.parse(sessionStorage.getItem('dr-chat-'+k))??d}catch{return d}},set(k,v){try{sessionStorage.setItem('dr-chat-'+k,JSON.stringify(v))}catch{}}};
 let history=store.get('h',[]),busy=false;
 const open=o=>{box.classList.toggle('open',o);box.inert=!o;ask.setAttribute('aria-expanded',o);if(o)setTimeout(()=>form.q.focus(),60)};
 ask.onclick=()=>open(!box.classList.contains('open'));$('#chatx').onclick=()=>{open(false);ask.focus()};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('open')){open(false);ask.focus()}});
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
