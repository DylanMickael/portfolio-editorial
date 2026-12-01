import {mkdir,cp,rm,writeFile,readFile,readdir} from 'node:fs/promises';
import {dirname} from 'node:path';
import {formatPrice} from './pricing.mjs';
import {pages} from './pages.mjs';
import {services as offers} from '../src/services.mjs';

const {rate,services}=JSON.parse(await readFile('pricing.json','utf8'));
const site='https://dylanmickael.github.io/portfolio-editorial/';
const person={'@type':'Person','@id':site+'#dylan',name:'Dylan Mickaël Rakotonarivo',jobTitle:'Ingénieur logiciel',url:site,image:site+'assets/og.jpg',address:{'@type':'PostalAddress',addressCountry:'MG'},sameAs:['https://mg.linkedin.com/in/dylan-rakotonarivo','https://github.com/DylanMickael','https://www.facebook.com/dylan.mickael.58']};
const offer=s=>({'@type':'Service',name:s.name,description:s.lead,url:site+s.path,provider:{'@id':site+'#dylan'},areaServed:'Madagascar',offers:{'@type':'Offer',priceSpecification:{'@type':'PriceSpecification',minPrice:Math.min(...services[s.key].packs),maxPrice:Math.max(...services[s.key].packs),priceCurrency:'MGA'}}});
const jsonld=p=>JSON.stringify({'@context':'https://schema.org','@graph':p.service?[person,offer(p.service)]:p.path==='services/'?[person,...offers.map(offer)]:[person]}).replace(/</g,'\\u003c');
const attr=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');

await writeFile('translations.js','window.PORTFOLIO_EN='+await readFile('locales/en.json','utf8')+';\n');
await rm('dist',{recursive:true,force:true});
await mkdir('dist/assets',{recursive:true});
const layout=await readFile('src/layout.html','utf8');
for (const p of pages) {
  const file=p.path===''||p.path.endsWith('/')?p.path+'index.html':p.path;
  // 404.html is served at any depth, so it needs absolute links.
  const root=p.path==='404.html'?new URL(site).pathname:'../'.repeat(file.split('/').length-1);
  let html=layout.replace('{{body}}',()=>p.body).replace('{{jsonld}}',()=>jsonld(p))
    .replaceAll('{{title}}',attr(p.title)).replaceAll('{{description}}',attr(p.description)).replaceAll('{{site}}',site).replaceAll('{{path}}',p.path).replaceAll('{{root}}',root)
    .replace('{{bodyclass}}','page-'+(p.path.split('/')[0].replace('.html','')||'accueil'))
    .replace(/\{\{price:(\w+):(\d)\}\}/g,(_,k,i)=>formatPrice(services[k].packs[i],'fr','MGA',rate))
    .replace(/(href|src|data-image)="@\/([^"]*)"/g,(_,a,u)=>`${a}="${(root+u)||'./'}"`);
  if (p.nav) html=html.replace(new RegExp(`data-nav="${p.nav}"`,'g'),`data-nav="${p.nav}" aria-current="page"`);
  if (p.path==='404.html') html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">\n  <meta name="robots" content="noindex">').replace(/ {2}<link rel="(canonical|alternate)".*\n/g,'');
  await mkdir(dirname('dist/'+file),{recursive:true});
  await writeFile('dist/'+file,html);
}
const helpers=(await readFile('scripts/pricing.mjs','utf8')).replace(/export /g,'');
await writeFile('dist/pricing.js',`(()=>{\n${helpers}window.formatPrice=formatPrice;window.PORTFOLIO_PRICING=${JSON.stringify({rate,services})};\nwindow.PORTFOLIO_PACKS=${JSON.stringify(Object.fromEntries(offers.map(s=>[s.key,s.packs.map(p=>p[0])])))};\n})();\n`);
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.filter(p=>p.path!=='404.html').map(p=>`<url><loc>${site}${p.path}</loc></url>`).join('')}</urlset>\n`);
for (const name of ['site.css','points.js','motifs.js','motion.js','favicon.svg','locale.js','translations.js','features.js','chat.js','public-config.js']) await cp(name,`dist/${name}`);
for (const name of ['dylan-at-work.webp','ades-workbench.webp','ades-terminal.webp','ades-knowledge.webp','miel-desktop.webp','miel-mobile.webp','miel-page.webp','jk-page.webp','jk-desktop.webp','jk-mobile.webp','gazela-desktop.webp','hajaina.webp','cyber.webp','slam.webp','gameload.webp','og.jpg','archivo.woff2','OFL-archivo.txt','host-grotesk.woff2','OFL-hostgrotesk.txt','voice.webp','facebook-0.webp','facebook-1.webp']) await cp(`assets/${name}`,`dist/assets/${name}`);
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
console.log(`Built ${pages.length} pages in dist/ and docs/ (GitHub Pages)`);
