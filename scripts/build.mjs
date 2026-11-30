import {mkdir,cp,rm,writeFile,readFile,readdir} from 'node:fs/promises';
import {formatPrice} from './pricing.mjs';

const {rate,services}=JSON.parse(await readFile('pricing.json','utf8'));
const site='https://dylanmickael.github.io/portfolio-editorial/';
const offers={presence:'Site web',digital:'Application métier',automation:'Automatisation et IA',training:'Formation en entreprise',advisory:'Accompagnement business'};
const jsonld={'@context':'https://schema.org','@graph':[
  {'@type':'Person','@id':site+'#dylan',name:'Dylan Mickaël Rakotonarivo',jobTitle:'Ingénieur logiciel',url:site,image:site+'assets/og.jpg',address:{'@type':'PostalAddress',addressCountry:'MG'},sameAs:['https://mg.linkedin.com/in/dylan-rakotonarivo','https://github.com/DylanMickael','https://www.facebook.com/dylan.mickael.58']},
  {'@type':'Service',name:'Sites, applications, automatisation et formation',provider:{'@id':site+'#dylan'},areaServed:'Madagascar',hasOfferCatalog:{'@type':'OfferCatalog',name:'Offres',itemListElement:Object.entries(offers).map(([k,name])=>{return {'@type':'Offer',name,url:`${site}#services`,priceSpecification:{'@type':'PriceSpecification',minPrice:Math.min(...services[k].packs),maxPrice:Math.max(...services[k].packs),priceCurrency:'MGA'}};})}}
]};
const fill=text=>text
  .replace(/\{\{price:(\w+):(\d)\}\}/g,(_,k,i)=>formatPrice(services[k].packs[i],'fr','MGA',rate))
  .replace('{{jsonld}}',()=>JSON.stringify(jsonld).replace(/</g,'\\u003c'));

await writeFile('translations.js','window.PORTFOLIO_EN='+await readFile('locales/en.json','utf8')+';\n');
await rm('dist',{recursive:true,force:true});
await mkdir('dist/assets',{recursive:true});
await writeFile('dist/index.html',fill(await readFile('index.html','utf8')));
const helpers=(await readFile('scripts/pricing.mjs','utf8')).replace(/export /g,'');
await writeFile('dist/pricing.js',`(()=>{\n${helpers}window.formatPrice=formatPrice;window.PORTFOLIO_PRICING=${JSON.stringify({rate,services})};\n})();\n`);
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}</loc></url><url><loc>${site}?lang=en</loc></url></urlset>\n`);
for (const name of ['site.css','points.js','motion.js','favicon.svg','locale.js','translations.js','features.js','public-config.js']) await cp(name,`dist/${name}`);
for (const name of ['dylan-at-work.webp','ades-workbench.webp','miel-desktop.webp','miel-mobile.webp','jk-desktop.webp','jk-mobile.webp','gazela-desktop.webp','hajaina.webp','cyber.webp','slam.webp','gameload.webp','og.jpg','tiktok-sans.woff2','OFL-tiktoksans.txt','voice.webp','facebook-0.webp','facebook-1.webp']) await cp(`assets/${name}`,`dist/assets/${name}`);
await cp('node_modules/gsap/dist/gsap.min.js','dist/assets/gsap.min.js');
for (const name of ['ScrollTrigger','ScrollSmoother','SplitText','DrawSVGPlugin']) await cp(`node_modules/gsap/dist/${name}.min.js`,`dist/assets/${name}.min.js`);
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
