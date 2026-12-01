export type Knowledge = {id:string;title:string;url:string;tags:string;fr:string;en:string};
const stop=new Set('a au aux avec ce ces dans de des du en et est je la le les leur moi mon ne on ou par pas pour que qui se ses son sur un une vos votre vous the of and to for in is are a an me my can could do does how what about tell please which has have he his she they their its it him her donne montre ecris dis moi toi tu il elle ca cela quel quelle quels quelles est-ce fait faire avez etes peux peut puis show give write'.split(' '));
export function tokens(s:string){return [...new Set(s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z0-9]{2,}/g)||[])].filter(t=>!stop.has(t)).map(t=>t.length>4&&t.endsWith('s')?t.slice(0,-1):t);}
export function retrieve(question:string,docs:Knowledge[],locale:'fr'|'en'){
 const query=tokens(question);return docs.map(d=>{
  const tags=tokens(d.tags),body=tokens(d[locale]);let score=0;
  for(const t of query){const tag=tags.includes(t),hit=body.includes(t);if(!tag&&!hit)continue;const df=docs.filter(x=>tokens(x.tags+' '+x[locale]).includes(t)).length;score+=(t==='dylan'?0.1:(tag?4:1))*Math.log(1+docs.length/(1+df));}
  return {doc:d,score};
 }).filter(x=>x.score>0.5).sort((a,b)=>b.score-a.score).slice(0,4).map(x=>x.doc);
}
