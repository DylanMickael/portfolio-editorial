import {mkdir,cp,rm,writeFile,readFile,readdir} from 'node:fs/promises';
import {dirname} from 'node:path';
import {formatPrice} from './pricing.mjs';
import {pages} from './pages.mjs';
import {services as offers,faq as generalFaq,payFaq} from '../src/services.mjs';
import {catalogue,products,cardPayments} from '../src/catalogue.mjs';

const {rate,services}=JSON.parse(await readFile('pricing.json','utf8'));
const site='https://dylanrakotonarivo.com/';
const person={'@type':'Person','@id':site+'#dylan',name:'Dylan Mickaël Rakotonarivo',jobTitle:'Ingénieur logiciel',url:site,image:site+'assets/og.jpg',address:{'@type':'PostalAddress',addressCountry:'MG'},sameAs:['https://mg.linkedin.com/in/dylan-rakotonarivo','https://github.com/DylanMickael','https://www.facebook.com/dylan.mickael.58']};
const offer=s=>({'@type':'Service',name:s.name,description:s.lead,url:site+s.path,provider:{'@id':site+'#dylan'},areaServed:'Madagascar',offers:{'@type':'Offer',priceSpecification:{'@type':'PriceSpecification',minPrice:Math.min(...services[s.key].packs),maxPrice:Math.max(...services[s.key].packs),priceCurrency:'MGA'}}});
const website={'@type':'WebSite','@id':site+'#site',url:site,name:'Dylan Rakotonarivo',inLanguage:'fr',publisher:{'@id':site+'#dylan'}};
const crumbName={automatisations:'Automatisations',commande:'Commander',services:'Services et prix',realisations:'Réalisations',formations:'Formations','a-propos':'À propos',questions:'Questions fréquentes',paiement:'Payer votre commande',contact:'Contact',guides:'Guides',confirmation:'Confirmation','mentions-legales':'Mentions légales',confidentialite:'Confidentialité',cookies:'Cookies',cgv:'Conditions de vente'};
const crumbs=p=>{const parts=p.path.split('/').filter(Boolean),list=[['Accueil','']];parts.forEach((x,i)=>list.push([i?(p.crumb||p.service?.name||p.work?.name||p.automation?.short):crumbName[x],parts.slice(0,i+1).join('/')+'/']));return{'@type':'BreadcrumbList',itemListElement:list.map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:site+path}))};};
const {catalogue:offerPrices}=JSON.parse(await readFile('pricing.json','utf8'));
const product=c=>({'@type':'Product',name:c.name,description:c.result,url:site+'automatisations/'+c.slug+'/',brand:{'@id':site+'#dylan'},offers:offerPrices.offers[c.slug].map((price,i)=>({'@type':'Offer',name:i?'Clé en main':'Modèle seul',price,priceCurrency:'EUR',availability:'https://schema.org/InStock',url:site+'automatisations/'+c.slug+'/'}))});
const faqPage=list=>({'@type':'FAQPage',mainEntity:list.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});
const jsonld=p=>{
  const graph=[person,website];
  if(p.path!=='404.html'){
    graph.push({'@type':p.path==='a-propos/'?'ProfilePage':p.path==='contact/'?'ContactPage':'WebPage','@id':site+p.path+'#page',url:site+p.path,name:p.title,description:p.description,inLanguage:'fr',isPartOf:{'@id':site+'#site'},...(p.path===''||p.path==='a-propos/'?{mainEntity:{'@id':site+'#dylan'}}:{}),primaryImageOfPage:site+'assets/'+ogImage(p)});
    if(p.path)graph.push(crumbs(p));
  }
  if(p.automation)graph.push(product(p.automation),faqPage(p.automation.faq));
  if(p.service)graph.push(offer(p.service),faqPage([...p.service.faq,...generalFaq.slice(0,3)]));
  if(p.path==='services/')graph.push(...offers.map(offer));
  if(p.path==='questions/')graph.push(faqPage([...generalFaq,...offers.flatMap(s=>s.faq)]));
  if(p.path==='paiement/')graph.push(faqPage(payFaq));
  if(p.work)graph.push({'@type':'CreativeWork',name:p.work.name,description:p.description,about:p.work.sector,image:site+'assets/'+ogImage(p),...(p.work.url?{url:p.work.url}:{}),contributor:{'@id':site+'#dylan'}});
  return JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c');
};
const ogImage=p=>p.work?`og-${p.work.id}.jpg`:'og.jpg';
// Screens under 720 px receive the light version of the large captures.
const light={'miel-desktop':1440,'jk-desktop':1440,'gazela-desktop':1440,'ades-workbench':2160,'ades-knowledge':2160,'ades-terminal':1727,'miel-page':1200,'jk-page':1200,'facebook-0':960};
const responsive=html=>html.replace(/<img src="([^"]*\/|)([\w-]+)\.webp"/g,(all,dir,name)=>light[name]?`<img src="${dir}${name}.webp" srcset="${dir}${name}-720.webp 720w, ${dir}${name}.webp ${light[name]}w" sizes="(max-width: 1000px) 92vw, 62vw"`:all).replace(/loading="lazy"/g,'loading="lazy" decoding="async"');
const day=new Date().toISOString().slice(0,10);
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
    .replaceAll('{{robots}}',p.path==='404.html'||p.noindex?'noindex':'index, follow, max-image-preview:large, max-snippet:-1').replaceAll('{{ogtype}}',p.work?'article':p.path==='a-propos/'?'profile':'website').replaceAll('{{ogimage}}',ogImage(p)).replaceAll('{{ogalt}}',attr(p.work?p.work.alt:'Dylan Rakotonarivo, ingénieur logiciel à Madagascar')).replaceAll('{{title}}',attr(p.title)).replaceAll('{{description}}',attr(p.description)).replaceAll('{{site}}',site).replaceAll('{{path}}',p.path).replaceAll('{{root}}',root)
    .replace('{{bodyclass}}','page-'+(p.path.split('/')[0].replace('.html','')||'accueil'))
    .replace(/\{\{price:(\w+):(\d)\}\}/g,(_,k,i)=>formatPrice(services[k].packs[i],'fr','EUR',rate))
    .replace(/\{\{ariary:(\w+):(\d)\}\}/g,(_,k,i)=>formatPrice(services[k].packs[i],'fr','MGA',rate))
    .replace(/(href|src|data-image)="@\/([^"]*)"/g,(_,a,u)=>`${a}="${(root+u)||'./'}"`);
  if (p.nav) html=html.replace(new RegExp(`data-nav="${p.nav}"`,'g'),`data-nav="${p.nav}" aria-current="page"`);
  if (p.path==='404.html') html=html.replace(/ {2}<link rel="canonical".*\n/g,'');
  html=responsive(html);
  await mkdir(dirname('dist/'+file),{recursive:true});
  await writeFile('dist/'+file,html);
}
const helpers=(await readFile('scripts/pricing.mjs','utf8')).replace(/export /g,'');
await writeFile('dist/pricing.js',`(()=>{\n${helpers}window.formatPrice=formatPrice;window.PORTFOLIO_PRICING=${JSON.stringify({rate,services})};\nwindow.PORTFOLIO_OFFERS=${JSON.stringify(Object.fromEntries([...catalogue.map(c=>[c.slug,{name:c.name,service:'automation',prices:{modele:offerPrices.offers[c.slug][0],'cle-en-main':offerPrices.offers[c.slug][1]},page:'automatisations/'+c.slug+'/',checkout:cardPayments?c.checkoutUrl:''}]),...products.map(p=>[p.slug,{name:p.name,service:'training',prices:{guide:offerPrices.products[p.slug][0]},page:'formations/#'+p.slug,checkout:cardPayments?p.checkoutUrl:''}])]))};\nwindow.PORTFOLIO_PACKS=${JSON.stringify(Object.fromEntries(offers.map(s=>[s.key,s.packs.map(p=>p[0])])))};\n})();\n`);
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.filter(p=>p.path!=='404.html'&&!p.noindex).map(p=>`<url><loc>${site}${p.path}</loc><lastmod>${day}</lastmod></url>`).join('')}</urlset>\n`);
for (const name of ['site.css','points.js','motifs.js','motion.js','favicon.svg','locale.js','translations.js','features.js','chat.js','public-config.js']) await cp(name,`dist/${name}`);
for (const name of ['dylan-at-work.webp','ades-workbench.webp','ades-terminal.webp','ades-knowledge.webp','miel-desktop.webp','miel-mobile.webp','miel-page.webp','jk-page.webp','jk-desktop.webp','jk-mobile.webp','gazela-desktop.webp','gazela-mobile.webp','ades-mobile.webp','hajaina.webp','cyber.webp','slam.webp','gameload.webp','og.jpg','og-miel.jpg','og-jk.jpg','og-gazela.jpg','og-ades.jpg','icon-180.png','icon-192.png','icon-512.png',...Object.keys(light).map(n=>n+'-720.webp'),'bricolage.woff2','geist.woff2','geist-mono.woff2','voice.webp','portrait-pro.webp','profil-dylan.webp','soutenance-jury.webp','soutenance-jury-carre.webp','facebook-0.webp','facebook-1.webp']) await cp(`assets/${name}`,`dist/assets/${name}`);
await cp('node_modules/gsap/dist/gsap.min.js','dist/assets/gsap.min.js');
for (const name of ['ScrollTrigger','SplitText','DrawSVGPlugin']) await cp(`node_modules/gsap/dist/${name}.min.js`,`dist/assets/${name}.min.js`);
await cp('node_modules/lenis/dist/lenis.min.js','dist/assets/lenis.min.js');await cp('node_modules/lenis/LICENSE','dist/assets/LICENSE-lenis.txt');
await mkdir('dist/knowledge',{recursive:true});
const compiled=JSON.parse(await readFile('supabase/functions/portfolio-api/knowledge.json','utf8'));
for (const file of (await readdir('knowledge')).filter(f=>f.endsWith('.md'))) {
  const doc=compiled.find(d=>file===d.id+'.md');
  await writeFile(`dist/knowledge/${file}`,doc?`# ${doc.title}\n\n## fr\n${doc.fr}\n\n## en\n${doc.en}\n`:await readFile(`knowledge/${file}`,'utf8'));
}
await writeFile('dist/site.webmanifest',JSON.stringify({name:'Dylan Rakotonarivo',short_name:'Dylan R.',lang:'fr',start_url:'./',display:'browser',background_color:'#f2efe8',theme_color:'#f2efe8',icons:[192,512].map(n=>({src:`assets/icon-${n}.png`,sizes:`${n}x${n}`,type:'image/png'}))}));
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: https://dylanrakotonarivo.com/sitemap.xml\n');
await writeFile('dist/.nojekyll','');
await writeFile('dist/_headers',`/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
/assets/*
  Cache-Control: public, max-age=86400, stale-while-revalidate=604800
`);
await writeFile('dist/_redirects','/formation /formations/ 301\n/formation/ /formations/ 301\n');
await rm('docs',{recursive:true,force:true});
await cp('dist','docs',{recursive:true});
console.log(`Built ${pages.length} pages in dist/ and docs/ (GitHub Pages)`);
