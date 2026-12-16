// E-mail to Dylan when an enquiry arrives. Off until RESEND_API_KEY and NOTIFY_EMAIL are set as Supabase secrets.
// Only what is needed to decide to open it: no visitor name, address, phone or message leaves the database.
const names:Record<string,string>={presence:'Site web',digital:'Application métier',automation:'Automatisation et IA',training:'Formations',advisory:'Accompagnement','lemuria-waitlist':'Lemuria · liste d’attente','lemuria-demo':'Lemuria · démo'};
const budgets:Record<string,string>={lt700k:'Moins de 700 000 Ar','700k-1m':'De 700 000 Ar à 1 M Ar','1m-2m':'De 1 à 2 M Ar',gt2m:'Plus de 2 M Ar'};
export function notification(e:{service:string;budget:string;locale:string},id:string,project:string){
 const name=names[e.service]||e.service;
 return {subject:`Nouvelle demande : ${name}`,text:`Une nouvelle demande est arrivée sur votre site.\n\nService : ${name}\nBudget : ${budgets[e.budget]||'non précisé'}\nLangue : ${e.locale==='en'?'anglais':'français'}\nRéférence : ${id}\n\nLire la demande (table project_enquiries) :\nhttps://supabase.com/dashboard/project/${project}/editor\n`};
}
export async function notify(e:{service:string;budget:string;locale:string},id:string):Promise<boolean>{
 const key=Deno.env.get('RESEND_API_KEY'),to=Deno.env.get('NOTIFY_EMAIL');if(!key||!to)return false;
 const project=new URL(Deno.env.get('SUPABASE_URL')!).hostname.split('.')[0],mail=notification(e,id,project);
 for(let attempt=0;attempt<2;attempt++){
  try{
   const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json','Idempotency-Key':'enquiry-'+id},body:JSON.stringify({from:Deno.env.get('NOTIFY_FROM')||'Portfolio <onboarding@resend.dev>',to:[to],...mail}),signal:AbortSignal.timeout(8000)});
   if(r.ok)return true;console.error('notification refused',r.status);if(r.status<500&&r.status!==429)return false;
  }catch{console.error('notification unreachable');}
 }
 return false;
}
