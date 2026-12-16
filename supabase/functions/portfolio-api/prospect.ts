// A new enquiry becomes a prospect in Atelier, Dylan's private application. Off until ATELIER_URL and ATELIER_INTAKE_TOKEN are set as Supabase secrets.
// The enquiry is already stored: whatever happens here, nothing is lost and the visitor does not wait.
const names:Record<string,string>={presence:'Site web',digital:'Application métier',automation:'Automatisation et IA',training:'Formations',advisory:'Accompagnement','lemuria-waitlist':'Lemuria · liste d’attente','lemuria-demo':'Lemuria · démo'};
type Enquiry={name:string;email:string;brief:string;service:string;timeline:string;budget:string;organisation:string;phone:string};
export function prospect(e:Enquiry,id:string){
 const facts=[['Service',names[e.service]||e.service],['Budget',e.budget],['Délai',e.timeline]].filter(([,v])=>v).map(([k,v])=>`${k} : ${v}`);
 return {externalId:'site-'+id,name:e.name,email:e.email,phone:e.phone,company:e.organisation,source:'Site',note:[e.brief.slice(0,3600),...facts].join('\n').slice(0,4000)};
}
export async function sendProspect(e:Enquiry,id:string):Promise<boolean>{
 const url=Deno.env.get('ATELIER_URL'),token=Deno.env.get('ATELIER_INTAKE_TOKEN');if(!url||!token)return false;
 for(let attempt=0;attempt<2;attempt++){
  try{const r=await fetch(new URL('/api/intake/prospects',url),{method:'POST',headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},body:JSON.stringify(prospect(e,id)),signal:AbortSignal.timeout(8000)});if(r.ok)return true;console.error('prospect refused',r.status);if(r.status<500)return false;}catch{console.error('atelier unreachable');}
 }
 return false;
}
