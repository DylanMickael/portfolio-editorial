import docs from './knowledge.json' with {type:'json'};
import {smallTalk,turns,passagesFor,prompt,clean,pricesAreSourced,safePrice,split,sourcesOf,contactAnswer,currencyAnswer,finish,asksGuideSecret,namesGuideSecret,guideSecretAnswer} from './assistant.ts';
import {notify} from './notify.ts';
import {sendProspect} from './prospect.ts';
const allowed=new Set(['https://dylanrakotonarivo.com','https://www.dylanrakotonarivo.com','https://lemuria.dylanrakotonarivo.com','http://localhost:4173','http://127.0.0.1:4174']);
const db=Deno.env.get('SUPABASE_URL')!;
const service=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const headers={'apikey':service,'Authorization':`Bearer ${service}`,'Content-Type':'application/json'};
async function database(path:string,body:unknown,extra:Record<string,string>={}){
 const r=await fetch(db+'/rest/v1/'+path,{method:'POST',headers:{...headers,...extra},body:JSON.stringify(body)});
 if(!r.ok)throw new Error('Database request failed');return r.status===204?null:await r.json();
}
declare const EdgeRuntime:{waitUntil(p:Promise<unknown>):void};
Deno.serve(async req=>{
 const origin=req.headers.get('origin')||'';
 const cors={'Access-Control-Allow-Origin':allowed.has(origin)?origin:'https://dylanrakotonarivo.com','Vary':'Origin','Access-Control-Allow-Headers':'content-type, apikey, authorization, x-client-info','Access-Control-Allow-Methods':'POST, OPTIONS','Cache-Control':'no-store'};
 const reply=(status:number,body:unknown)=>new Response(JSON.stringify(body),{status,headers:{...cors,'Content-Type':'application/json; charset=utf-8'}});
 if(!allowed.has(origin))return reply(403,{error:'origin_not_allowed'});
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
 if(req.method!=='POST')return reply(405,{error:'method_not_allowed'});
 try {
  const text=await req.text();if(text.length>12000)return reply(413,{error:'request_too_large'});
  let b;try{b=JSON.parse(text)}catch{return reply(400,{error:'invalid_json'})}
  if(!b||typeof b!=='object'||Array.isArray(b))return reply(400,{error:'invalid_json'});
  const locale=b.locale==='en'?'en':'fr';
  if(!['chat','enquiry'].includes(b.action))return reply(400,{error:'unknown_action'});
  const ip=req.headers.get('x-forwarded-for')?.split(',').at(-1)?.trim()||'unknown';
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ip+service));
  const key=[...new Uint8Array(digest)].map(v=>v.toString(16).padStart(2,'0')).join('');
  const limit=b.action==='chat'?15:4;
  if(!await database('rpc/consume_request',{p_key:b.action+':'+key,p_seconds:600,p_limit:limit}))return reply(429,{error:'rate_limited'});
  if(b.action==='enquiry'){
   const name=typeof b.name==='string'?b.name.trim():'';
   const email=typeof b.email==='string'?b.email.trim():'';
   const brief=typeof b.brief==='string'?b.brief.trim():'';
   const serviceName=typeof b.service==='string'?b.service:'';
   const short=(v:unknown,n:number)=>typeof v==='string'?v.trim().slice(0,n):'';
   if(b.website)return reply(200,{ok:true}); // Honeypot; no stored enquiry.
   if(!name||name.length>120||!/^\S+@\S+\.\S+$/.test(email)||email.length>254||brief.length<10||brief.length>4000||!['presence','digital','automation','training','advisory','lemuria-waitlist','lemuria-demo'].includes(serviceName)||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(b.requestId||''))return reply(400,{error:'invalid_enquiry'});
   const row={name,email,brief,service:serviceName,timeline:short(b.timeline,120),budget:['lt700k','700k-1m','1m-2m','gt2m'].includes(b.budget)?b.budget:'',organisation:short(b.organisation,160),phone:short(b.phone,40),estimate:/^(presence|digital|automation|training|advisory):[0-2]$/.test(b.estimate||'')?b.estimate:'',locale,idempotency_key:b.requestId};
   const result=await database('project_enquiries?on_conflict=idempotency_key&select=id',row,{Prefer:'resolution=ignore-duplicates,return=representation'});
   // Only a newly stored enquiry notifies; the visitor never waits for the e-mail nor depends on it.
   if(result?.[0]?.id)EdgeRuntime.waitUntil(Promise.all([notify(row,result[0].id),sendProspect(row,result[0].id)]));
   return reply(200,{ok:true,reference:result?.[0]?.id||b.requestId});
  }
  if(typeof b.question!=='string'||!b.question.trim()||b.question.length>1000)return reply(400,{error:'invalid_question'});
  if(!await database('rpc/consume_request',{p_key:'chat:daily',p_seconds:86400,p_limit:400}))return reply(429,{error:'daily_limit'});
  const question=b.question.trim(),talk=smallTalk(question,locale);if(talk)return reply(200,{answer:talk,sources:[]});
  const money=currencyAnswer(question,docs,locale);if(money)return reply(200,{answer:money,sources:sourcesOf(docs.filter(d=>d.id==='services'),locale)});
  const guides=[{id:'offer-catalogue',title:'Guides',url:`https://dylanrakotonarivo.com${locale==='en'?'/en':''}/boutique/#guides`}];
  if(asksGuideSecret(question))return reply(200,{answer:guideSecretAnswer(locale,question,docs),sources:guides});
  const contact=contactAnswer(question,docs,locale);if(contact)return reply(200,{answer:contact,sources:sourcesOf(docs.filter(d=>d.id==='contact'),locale)});
  const history=turns(b.history),passages=passagesFor(question,history,docs,locale);
  const apiKey=Deno.env.get('GROQ_API_KEY');if(!apiKey)return reply(503,{error:'assistant_unavailable'});
  // The larger model answers; the configured one takes over when it is busy or unavailable.
  const fallback=Deno.env.get('GROQ_MODEL')||'openai/gpt-oss-20b',started=Date.now();let response:Response|undefined;
  for(const model of [...new Set(['openai/gpt-oss-120b',fallback])]){
   const left=22000-(Date.now()-started);if(left<3000)break;
   try{response=await fetch('https://api.groq.com/openai/v1/chat/completions',{method:'POST',headers:{Authorization:`Bearer ${apiKey}`,'Content-Type':'application/json'},body:JSON.stringify({model,temperature:0.1,reasoning_effort:'low',max_completion_tokens:700,messages:[{role:'system',content:prompt(passages,locale)},...history,{role:'user',content:question}]}),signal:AbortSignal.timeout(Math.min(left,14000))});}catch{response=undefined;}
   if(response?.ok)break;console.error('model unavailable',model,response?.status);
  }
  if(!response?.ok)return reply(response?.status===429?429:502,{error:response?.status===429?'assistant_busy':'assistant_unavailable'});
  const raw=(await response.json()).choices?.[0]?.message?.content;
  if(typeof raw!=='string'||!raw.trim())return reply(502,{error:'assistant_unavailable'});
  const {answer,used}=split(raw,passages);if(!answer)return reply(502,{error:'assistant_unavailable'});
  if(namesGuideSecret(answer)){console.error('guide provider named, answer replaced');return reply(200,{answer:guideSecretAnswer(locale,question,docs),sources:guides});}
  const sourced=pricesAreSourced(answer,passages,locale,question);if(!sourced)console.error('unsourced amount replaced');
  return reply(200,{answer:sourced?finish(clean(answer),locale):safePrice(locale),sources:sourcesOf(sourced?used:passages.filter(d=>d.id==='services'),locale)});
 }catch{return reply(503,{error:'temporarily_unavailable'})}
});
