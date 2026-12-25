import {readdir,readFile,writeFile} from 'node:fs/promises';
import {formatPrice} from './pricing.mjs';
import {catalogue,products} from '../src/catalogue.mjs';

// {{prices:service}} in the Markdown base is replaced from pricing.json, so prices live in one place.
const {rate,services,catalogue:offerPrices}=JSON.parse(await readFile('pricing.json','utf8'));
const english=JSON.parse(await readFile('locales/en.json','utf8'));
const both=(v,lang)=>`${formatPrice(v,lang,'EUR',rate)} (${formatPrice(v,lang,'MGA',rate)})`;
const prices=(text,lang)=>text.replace(/\{\{prices:(\w+)\}\}/g,(_,k)=>services[k].packs.map(v=>both(v,lang)).join(', ')).replace(/\{\{price:(\w+):(\d)\}\}/g,(_,k,i)=>both(services[k].packs[i],lang));
// Catalogue prices are written in euros in pricing.json; the ariary is derived from the rate, as on the site.
const eur=(v,lang)=>`${lang==='fr'?`${v} €`:`€${v}`} (${formatPrice(Math.round(v*rate/1000)*1000,lang)})`; // ariary rounded to 1 000, as on the site (arFromEur)
const tr=(text,lang)=>lang==='fr'?text:english[text]||text;
const catalogueText=lang=>catalogue.map(c=>{const [diy,turnkey]=offerPrices.offers[c.slug];return lang==='fr'
 ?`« ${c.name} » : ${c.problem} ${c.result} Modèle à installer soi-même ${eur(diy,lang)} ; mise en place clé en main ${eur(turnkey,lang)}. Page : /automatisations/${c.slug}/.`
 :`“${tr(c.name,lang)}”: ${tr(c.problem,lang)} ${tr(c.result,lang)} Template to install yourself ${eur(diy,lang)}; turnkey setup ${eur(turnkey,lang)}. Page: /automatisations/${c.slug}/.`;}).join(' ');
const guidesText=lang=>products.map(p=>{const v=offerPrices.products[p.slug][0];return lang==='fr'
 ?`« ${p.name} » : ${p.description} Guide PDF illustré en ${p.parts.length} parties (${p.parts.join(', ')}), ${v===0?'gratuit : seul l’e-mail est demandé, aucun paiement':eur(v,lang)}. Page : /boutique/${p.slug}/.`
 :`“${tr(p.name,lang)}”: ${tr(p.description,lang)} Illustrated PDF guide in ${p.parts.length} parts (${p.parts.map(x=>tr(x,lang)).join(', ')}), ${v===0?'free: only the e-mail is asked for, no payment':eur(v,lang)}. Page: /boutique/${p.slug}/.`;}).join(' ')+(lang==='fr'
 ?' Chaque guide est envoyé en PDF par e-mail sous 24 h ouvrées après confirmation du paiement (après la demande, pour un guide gratuit) ; il ne se télécharge pas sur le site. Le site publie seulement le titre, la description, les parties, le nombre de pages et le prix : le fournisseur, les sites utilisés, les étapes détaillées, les réglages et les règles expliqués dans un guide ne sont pas publiés, ils sont dans le PDF.'
 :' Each guide is sent as a PDF by e-mail within 24 working hours after payment is confirmed (after the request, for a free guide); it is not downloaded from the site. The site only publishes the title, description, parts, page count and price: the provider, the sites used, the detailed steps, the settings and the rules explained in a guide are not published, they are in the PDF.');
const expand=(text,lang)=>text.replace('{{catalogue}}',()=>catalogueText(lang)).replace('{{guides}}',()=>guidesText(lang));
const docs=[];
for(const file of (await readdir('knowledge')).filter(f=>f.endsWith('.md')).sort()){
 const raw=await readFile(`knowledge/${file}`,'utf8');
 docs.push({id:raw.match(/^id: (.+)$/m)[1],title:raw.match(/^# (.+)$/m)[1],url:raw.match(/^source: (.+)$/m)[1],tags:raw.match(/^tags: (.+)$/m)[1],fr:prices(expand(raw.split('## fr\n')[1].split('\n## en')[0].trim(),'fr'),'fr'),en:prices(expand(raw.split('## en\n')[1].trim(),'en'),'en')});
}
await writeFile('supabase/functions/portfolio-api/knowledge.json',JSON.stringify(docs,null,2));
