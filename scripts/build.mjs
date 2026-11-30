import {mkdir,cp,rm,writeFile,readFile,readdir} from 'node:fs/promises';
import {formatRange,fullRange} from './pricing.mjs';

const {rate,services}=JSON.parse(await readFile('pricing.json','utf8'));
const site='https://dylanmickael.github.io/portfolio-editorial/';
const offers={presence:'Présence en ligne',digital:'Digitalisation',automation:'Automatisation & IA',training:'Formation en entreprise',advisory:'Accompagnement business'};
const jsonld={'@context':'https://schema.org','@graph':[
  {'@type':'Person','@id':site+'#dylan',name:'Dylan Mickaël Rakotonarivo',jobTitle:'Ingénieur logiciel',url:site,image:site+'assets/og.jpg',address:{'@type':'PostalAddress',addressCountry:'MG'},sameAs:['https://mg.linkedin.com/in/dylan-rakotonarivo','https://github.com/DylanMickael','https://www.facebook.com/dylan.mickael.58']},
  {'@type':'Service',name:'Sites, applications, automatisation et formation',provider:{'@id':site+'#dylan'},areaServed:'Madagascar',hasOfferCatalog:{'@type':'OfferCatalog',name:'Offres',itemListElement:Object.entries(offers).map(([k,name])=>{const [minPrice,maxPrice]=fullRange(services[k].scopes);return {'@type':'Offer',name,url:`${site}#offre-${k}`,priceSpecification:{'@type':'PriceSpecification',minPrice,maxPrice,priceCurrency:'MGA'}};})}}
]};
const fill=text=>text
  .replace(/\{\{price:(\w+):(MGA|EUR)\}\}/g,(_,k,c)=>(c==='EUR'?'soit environ ':'')+formatRange(fullRange(services[k].scopes),'fr',c,rate))
  .replace(/\{\{scope:(\w+):(\d)\}\}/g,(_,k,i)=>formatRange(services[k].scopes[i],'fr','MGA',rate))
  .replace('{{jsonld}}',()=>JSON.stringify(jsonld).replace(/</g,'\\u003c'));

await writeFile('translations.js','window.PORTFOLIO_EN='+await readFile('locales/en.json','utf8')+';\n');
await rm('dist',{recursive:true,force:true});
await mkdir('dist/assets',{recursive:true});
await writeFile('dist/index.html',fill(await readFile('index.html','utf8')));
const helpers=(await readFile('scripts/pricing.mjs','utf8')).replace(/export /g,'');
await writeFile('dist/pricing.js',`(()=>{\n${helpers}window.formatRange=formatRange;window.fullRange=fullRange;window.PORTFOLIO_PRICING=${JSON.stringify({rate,services})};\n})();\n`);
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}</loc></url><url><loc>${site}?lang=en</loc></url></urlset>\n`);
for (const name of ['styles.css','business.css','script.js','favicon.svg','locale.js','translations.js','features.js','public-config.js']) await cp(name,`dist/${name}`);
for (const name of ['dylan-at-work.webp','ades-workbench.webp','ades-knowledge.webp','ades-terminal.webp','miel-desktop.webp','miel-mobile.webp','jk-desktop.webp','jk-mobile.webp','gazela-desktop.webp','lova.webp','hajaina.webp','cyber.webp','slam.webp','gameload.webp','og.jpg','tiktok-sans.woff2','OFL-tiktoksans.txt','anton.ttf','OFL-anton.txt','voice.webp','facebook-0.webp','facebook-1.webp']) await cp(`assets/${name}`,`dist/assets/${name}`);
await cp('node_modules/gsap/dist/gsap.min.js','dist/assets/gsap.min.js');
await cp('node_modules/gsap/dist/ScrollTrigger.min.js','dist/assets/ScrollTrigger.min.js');
await mkdir('dist/knowledge',{recursive:true});
const compiled=JSON.parse(await readFile('supabase/functions/portfolio-api/knowledge.json','utf8'));
for (const file of (await readdir('knowledge')).filter(f=>f.endsWith('.md'))) {
  const doc=compiled.find(d=>file===d.id+'.md');
  await writeFile(`dist/knowledge/${file}`,doc?`# ${doc.title}\n\n## fr\n${doc.fr}\n\n## en\n${doc.en}\n`:await readFile(`knowledge/${file}`,'utf8'));
}
await writeFile('dist/.nojekyll','');
await rm('docs',{recursive:true,force:true});
await cp('dist','docs',{recursive:true});
console.log('Built static portfolio in dist/ and docs/ (GitHub Pages)');
