import {readdir,readFile,writeFile} from 'node:fs/promises';
import {formatPrice} from './pricing.mjs';

// {{prices:service}} in the Markdown base is replaced from pricing.json, so prices live in one place.
const {rate,services}=JSON.parse(await readFile('pricing.json','utf8'));
const both=(v,lang)=>`${formatPrice(v,lang,'EUR',rate)} (${formatPrice(v,lang,'MGA',rate)})`;
const prices=(text,lang)=>text.replace(/\{\{prices:(\w+)\}\}/g,(_,k)=>services[k].packs.map(v=>both(v,lang)).join(', ')).replace(/\{\{price:(\w+):(\d)\}\}/g,(_,k,i)=>both(services[k].packs[i],lang));
const docs=[];
for(const file of (await readdir('knowledge')).filter(f=>f.endsWith('.md')).sort()){
 const raw=await readFile(`knowledge/${file}`,'utf8');
 docs.push({id:raw.match(/^id: (.+)$/m)[1],title:raw.match(/^# (.+)$/m)[1],url:raw.match(/^source: (.+)$/m)[1],tags:raw.match(/^tags: (.+)$/m)[1],fr:prices(raw.split('## fr\n')[1].split('\n## en')[0].trim(),'fr'),en:prices(raw.split('## en\n')[1].trim(),'en')});
}
await writeFile('supabase/functions/portfolio-api/knowledge.json',JSON.stringify(docs,null,2));
