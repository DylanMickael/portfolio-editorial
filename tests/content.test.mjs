import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {audit} from '../scripts/i18n-check.mjs';
import {formatPrice} from '../scripts/pricing.mjs';
import {pages} from '../scripts/pages.mjs';
import {catalogue} from '../src/catalogue.mjs';
const pricing=JSON.parse(readFileSync('pricing.json','utf8'));
const base=JSON.parse(readFileSync('supabase/functions/portfolio-api/knowledge.json','utf8'));
const file=p=>p.path===''||p.path.endsWith('/')?p.path+'index.html':p.path;
const html=p=>readFileSync('docs/'+file(p),'utf8');
test('every French string has an English version',async()=>assert.deepEqual((await audit()).missing,[]));
test('prices follow the bracket: 699 000 to 2 M Ar, training below',()=>{for(const [k,s] of Object.entries(pricing.services)){assert.equal(s.packs.length,3);s.packs.forEach((v,i)=>{if(i)assert.ok(v>s.packs[i-1]);k==='training'?assert.ok(v<699000):assert.ok(v>=699000&&v<=2000000);});}});
test('formats prices in both languages and currencies',()=>{
 assert.equal(formatPrice(699000,'fr'),'699 000 Ar');assert.equal(formatPrice(1200000,'en'),'MGA 1,200,000');assert.equal(formatPrice(699000,'fr','EUR',4980),'140 €');
});
test('no page has an unresolved token or site-root link',()=>{for(const p of pages){assert.doesNotMatch(html(p),/\{\{/,p.path);assert.doesNotMatch(html(p),/"@\//,p.path);}});
test('every internal link, image and script of every page exists',()=>{
 for(const p of pages)for(const m of html(p).matchAll(/(?:href|src|data-image)="([^"#]+)"/g)){
  const u=m[1].split(/[?#]/)[0];if(/^(https?:|mailto:|data:)/.test(u)||!u)continue;
  const at=u.startsWith('/portfolio-editorial/')?u.slice('/portfolio-editorial/'.length):join(dirname(file(p)),u);
  const target=join('docs',at,u.endsWith('/')?'index.html':'');assert.ok(existsSync(target),`${p.path||'accueil'} -> ${u}`);
 }});
test('every page has one h1, its own title, description and canonical address',()=>{
 const seen=new Set();for(const p of pages){const h=html(p);assert.equal((h.match(/<h1\b/g)||[]).length,1,p.path);assert.ok(!seen.has(p.title));seen.add(p.title);assert.ok(p.description.length>20);if(p.path!=='404.html')assert.ok(h.includes(`rel="canonical" href="https://dylanrakotonarivo.com/${p.path}"`));}});
test('cards use one radius token, two families and one vermilion',()=>{const css=readFileSync('site.css','utf8');assert.deepEqual([...css.matchAll(/border-radius:([^;}]+)/g)].map(m=>m[1]).filter(v=>!/^(0|8px|10px|12px|50%|99px|var\(--r\)|calc\(var\(--r\) \+ 4px\))$/.test(v)),[]);
 assert.deepEqual([...css.matchAll(/@font-face\{font-family:(\w+)/g)].map(m=>m[1]),['Archivo','Host']);assert.match(css,/--bg:#f2efe8;.*--accent:#ff4a12/);
 for(const f of ['site.css','src/layout.html','scripts/pages.mjs','points.js','favicon.svg'])assert.doesNotMatch(readFileSync(f,'utf8'),/bodoni|tiktok|#0f4a35|#1f3bff|#0c1a4b|#ffd166|#f6c945/i,f);});
test('the menu offers the quote and the chat shows a mark, not a photo',()=>{for(const p of pages){assert.match(html(p),/<nav id="site-nav"[^>]*>.*class="nav-quote".*<\/nav><div class="header-tools"/);assert.doesNotMatch(html(p),/dylan-avatar/);assert.equal((html(p).match(/class="chat-mark"/g)||[]).length,2);}});
test('rules stay thin',()=>{const css=readFileSync('site.css','utf8');assert.deepEqual([...css.matchAll(/(?:border[a-z-]*|outline):([\d.]+)px solid/g)].map(m=>+m[1]).filter(v=>v>2),[]);});
test('pages stay light: no text wall, a short main on every page',()=>{for(const p of pages.filter(p=>!/^(questions|contact|404|a-propos|paiement|realisations)/.test(p.path))){const m=main(p).replace(/<dialog[\s\S]*?<\/dialog>/g,''),words=m.replace(/<[^>]+>/g,' ').trim().split(/\s+/).length;assert.ok(words<1500,p.path+' '+words);}});
test('the home page previews every page of the site',()=>{const m=html(pages[0]).match(/<main[\s\S]*<\/main>/)[0];for(const p of pages.filter(p=>p.path&&p.path!=='404.html'&&p.path!=='commande/'&&!p.automation))assert.ok(m.includes(`href="${p.path}"`)||m.includes(`href="${p.path}?`),p.path);});
test('prices sit on the cards: three plans on each service page, one per offer on the services hub',()=>{const n=p=>(main(p).match(/<strong data-price=/g)||[]).length;
 for(const p of pages.filter(p=>p.service))assert.equal(n(p),p.service.key==='training'?7:4,p.path);assert.equal(n(pageOf('services/')),5);assert.ok(n(pages[0])>=1);assert.equal(n(pageOf('guides/')),0);});
test('the three plans of a service are priced like pricing.json, the second is badged',()=>{for(const p of pages.filter(p=>p.service)){const m=main(p).match(/<div class="plans">[\s\S]*?<\/div><\/section>/)[0];assert.equal((m.match(/<article class="plan/g)||[]).length,3);assert.equal((m.match(/plan-badge/g)||[]).length,1);for(const v of pricing.services[p.service.key].packs)assert.ok(m.includes(formatPrice(v,'fr','EUR',pricing.rate)),p.path);}});
test('the menu button is an icon with a name',()=>{for(const p of pages)assert.match(html(p),/<button class="menu-toggle"[^>]*aria-label="Ouvrir le menu"><svg[\s\S]*?<\/svg><\/button>/);});
test('the assistant base carries the prices of pricing.json',()=>{const d=base.find(d=>d.id==='services');for(const s of Object.values(pricing.services))for(const v of s.packs)assert.ok(d.fr.includes(`${formatPrice(v,'fr','EUR',pricing.rate)} (${formatPrice(v,'fr')})`))});
test('every page cited by the assistant exists',()=>{for(const d of base){const path=d.url.match(/portfolio-editorial\/(.*)$/)?.[1];assert.ok(path===undefined||pages.some(p=>p.path===path),d.id+' '+d.url);}});
test('search engines: short unique titles, full descriptions, one language, valid structured data',()=>{
 const seen=new Set();for(const p of pages){const h=html(p),g=JSON.parse(h.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])['@graph'];
  assert.doesNotMatch(h,/hreflang/);if(p.path==='404.html'){assert.match(h,/name="robots" content="noindex"/);assert.doesNotMatch(h,/rel="canonical"/);continue;}
  assert.ok(p.title.length>=30&&p.title.length<=60,`${p.path} titre ${p.title.length}`);assert.ok(p.description.length>=120&&p.description.length<=160,`${p.path} description ${p.description.length}`);assert.ok(!seen.has(p.description));seen.add(p.description);
  assert.match(h,p.noindex?/name="robots" content="noindex/:/name="robots" content="index, follow/);for(const m of ['og:image:alt','og:site_name','twitter:title','twitter:image'])assert.ok(h.includes(`"${m}"`),p.path+m);
  const og=h.match(/og:image" content="[^"]*assets\/([^"]+)"/)[1];assert.ok(existsSync('docs/assets/'+og),og);
  const types=g.map(x=>x['@type']);assert.ok(types.includes('Person')&&types.includes('WebSite'));if(p.path)assert.ok(types.includes('BreadcrumbList'),p.path);if(p.service||p.path==='questions/')assert.ok(types.includes('FAQPage'));if(p.work)assert.ok(types.includes('CreativeWork'));
  for(const b of g.filter(x=>x['@type']==='BreadcrumbList'))for(const i of b.itemListElement)assert.ok(i.name&&i.item.startsWith('https://'),p.path);
  for(const f of g.filter(x=>x['@type']==='FAQPage'))for(const q of f.mainEntity)assert.ok(h.includes(q.name),q.name);}
 assert.ok(existsSync('docs/site.webmanifest'));assert.match(readFileSync('docs/sitemap.xml','utf8'),/<lastmod>\d{4}-\d\d-\d\d</);});
test('smooth scroll runs on Lenis alone',()=>{const m=readFileSync('motion.js','utf8');assert.match(m,/new Lenis/);assert.doesNotMatch(m,/ScrollSmoother|clipPath: 'inset\(0 0 100%/);for(const p of pages){assert.ok(html(p).includes('lenis.min.js'));assert.doesNotMatch(html(p),/ScrollSmoother|smooth-wrapper/);}});
test('responsive images point to real files',()=>{for(const p of pages)for(const [,s] of html(p).matchAll(/srcset="([^"]+)"/g))for(const u of s.split(', '))assert.ok(existsSync(join('docs',dirname(file(p)),u.split(' ')[0])),u);});
test('chat suggestions appear only with the first message',()=>{const j=readFileSync('chat.js','utf8');assert.equal((j.match(/suggest\(/g)||[]).length,2);assert.equal(j,readFileSync('docs/chat.js','utf8'));});
test('every price shows the euro first and the ariary underneath',()=>{for(const p of pages){const m=html(p).match(/<main[\s\S]*<\/main>/)[0],all=[...m.matchAll(/<span class="money"><strong data-price="(\w+):(\d)">([^<]+)<\/strong><small data-price="\1:\2" data-cur="MGA">([^<]+)<\/small><\/span>/g)];assert.equal(all.length,(m.match(/<strong data-price=/g)||[]).length,p.path);for(const [,k,i,e,a] of all){assert.equal(e,formatPrice(pricing.services[k].packs[i],'fr','EUR',pricing.rate));assert.equal(a,formatPrice(pricing.services[k].packs[i],'fr'));}}});
test('the menu says Formations',()=>{for(const p of pages)assert.match(html(p),/data-nav="formations"[^>]*>Formations</);});
test('the chat follows the visible area and keeps one quiet header',()=>{const j=readFileSync('chat.js','utf8'),c=readFileSync('site.css','utf8');assert.match(j,/visualViewport/);assert.match(c,/height:var\(--seen,100dvh\)/);for(const p of pages)assert.doesNotMatch(html(p),/répond tout de suite<|Assistant de Dylan/);});
test('trainings are priced per person',()=>{const h=html(pages.find(p=>p.path==='formations/'));assert.ok((h.match(/class="unit">par personne/g)||[]).length>=3);});
test('the services hub lists every offer with a category filter and a comparison table',()=>{const m=main(pageOf('services/'));assert.equal((m.match(/class="card offer-card"/g)||[]).length,7);assert.ok(m.includes('data-tabs="services-grid"'));assert.equal((m.match(/data-need=/g)||[]).length,7);assert.match(m,/<table class="compare">/);assert.match(m,/class="assure"|aria-label="Nos engagements"/);for(const s of ['services/site-web/','services/application-metier/','services/automatisation-ia/','services/accompagnement/','formations/','automatisations/','guides/'])assert.ok(m.includes(`href="../${s}"`),s);});
// Catalogue restructure: /automatisations/, one page per automation, /commande/.
const slugs=catalogue.map(c=>c.slug),pageOf=path=>pages.find(p=>p.path===path),main=p=>html(p).match(/<main[\s\S]*<\/main>/)[0];
const eurRound=v=>formatPrice(Math.round(v*pricing.rate/1000)*1000,'fr');
test('the catalogue has its own list and one page per automation, all in the sitemap',()=>{
 assert.equal(slugs.length,8);assert.ok(pageOf('automatisations/'));const map=readFileSync('docs/sitemap.xml','utf8');
 for(const s of slugs){assert.ok(pageOf(`automatisations/${s}/`),s);assert.ok(map.includes(`/automatisations/${s}/<`),s);}
 assert.ok(map.includes('/automatisations/<'));assert.ok(!map.includes('/commande/<'),'the order page stays out of the sitemap');});
test('the list shows every automation with both prices, euro first and rounded ariary beneath',()=>{
 const m=main(pageOf('automatisations/'));assert.equal((m.match(/class="auto-card"/g)||[]).length,8);
 for(const c of catalogue){const [a,b]=pricing.catalogue.offers[c.slug];assert.ok(m.includes(`automatisations/${c.slug}/"`),c.slug);
  for(const v of [a,b])assert.ok(m.includes(`<span class="money"><strong data-eur="${v}">${v} €</strong><small data-eur="${v}" data-cur="MGA">${eurRound(v)}</small></span>`),c.slug+v);}
 assert.ok(m.includes('data-filters')&&m.includes('data-metiers=')&&m.includes('data-outils='),'filter hooks without JS dependence');});
test('every automation page carries the ten blocks, five questions and two formulas',()=>{
 for(const c of catalogue){const p=pageOf(`automatisations/${c.slug}/`),m=main(p),[a,b]=pricing.catalogue.offers[c.slug];
  for(const id of ['formulas-title','change-title','flow-title','facts-title','faq-title','others-title'])assert.ok(m.includes(`id="${id}"`),c.slug+id);
  assert.equal((m.match(/<details>/g)||[]).length,5,c.slug);assert.equal(c.faq.length,5);assert.equal((m.match(/<ol class="flow"[\s\S]*?<\/ol>/)[0].match(/<li[ >]/g)||[]).length,c.flow.length);
  assert.ok(m.includes(`/commande/?offre=${c.slug}&amp;formule=modele`)||m.includes(`commande/?offre=${c.slug}&amp;formule=modele`),c.slug);assert.ok(m.includes(`offre=${c.slug}&amp;formule=cle-en-main`),c.slug);
  assert.ok(m.includes(`data-eur="${a}"`)&&m.includes(`data-eur="${b}"`),c.slug);
  const g=JSON.parse(html(p).match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])['@graph'];assert.ok(g.some(x=>x['@type']==='Product'&&x.offers.length===2),c.slug);assert.ok(g.some(x=>x['@type']==='FAQPage'),c.slug);}});
test('purchase buttons lead to the order page, never to the quote form',()=>{
 for(const p of pages){const h=html(p);for(const o of [...slugs,'nom-de-domaine-gratuit'])assert.ok(!h.includes(`contact/?service=automation&amp;offre=${o}`)&&!h.includes(`contact/?service=training&amp;offre=${o}`),p.path+o);}
 const g=html(pages.find(p=>p.path==='formations/'));assert.ok(g.includes('commande/?offre=nom-de-domaine-gratuit&amp;formule=guide'));});
test('the order page offers a form, every product link and no unresolved checkout',()=>{
 const p=pageOf('commande/'),h=html(p);assert.match(h,/name="robots" content="noindex/);
 for(const n of ['name','email','phone','country'])assert.ok(h.includes(`name="${n}"`),n);
 for(const x of [...slugs.map(s=>`offre=${s}&amp;formule=cle-en-main`),'offre=nom-de-domaine-gratuit&amp;formule=guide'])assert.ok(h.includes(x),x);
 for(const x of ['032 80 408 60','034 50 156 58','https://wa.me/261328040860','Taptap Send'])assert.ok(h.includes(x),x);
 const js=readFileSync('features.js','utf8');assert.match(js,/action:'enquiry'/);assert.match(js,/orderRef/);assert.match(js,/Commande : \$\{offer\.name\}/);
 for(const c of catalogue)assert.equal(typeof c.checkoutUrl,'string');
 const bundle=readFileSync('docs/pricing.js','utf8');for(const s of slugs)assert.ok(bundle.includes(`"${s}":{"name"`),s);assert.ok(bundle.includes('"nom-de-domaine-gratuit":{"name"'));});
test('the order brief and service fit the Supabase validation',()=>{
 const api=readFileSync('supabase/functions/portfolio-api/index.ts','utf8');assert.match(api,/\['presence','digital','automation','training','advisory'\]/);
 const bundle=readFileSync('docs/pricing.js','utf8'),services=new Set([...bundle.matchAll(/"service":"(\w+)"/g)].map(m=>m[1]));for(const s of services)assert.ok(['automation','training'].includes(s),s);
 const brief=`Réf. CMD-ABC123 — Commande : ${catalogue[0].name} — Modèle seul — 39 € (194 000 Ar) — Pays : Madagascar`;assert.ok(brief.length>=10&&brief.length<=4000);});
test('the top bar has a mega-menu per pillar: Services, Guides, Formations, then Réalisations and À propos',()=>{
 for(const p of pages){const nav=html(p).match(/<nav id="site-nav"[^>]*>(.*?)<\/nav><div class="header-tools"/)[1];assert.deepEqual([...nav.matchAll(/<a [^>]*data-nav="[^"]+"[^>]*>([^<]+)<\/a>/g)].map(m=>m[1]),['Services','Guides','Formations','Réalisations','À propos','Demander un devis'],p.path);assert.equal((nav.match(/class="mega"/g)||[]).length,3,p.path);}
 assert.match(html(pageOf('automatisations/')),/data-nav="services" aria-current="page"/);assert.match(html(pageOf('guides/')),/data-nav="guides" aria-current="page"/);});
test('the home page has a promo hero, filter tabs, featured automations and the reassurance strip',()=>{
 const m=main(pages[0]);assert.ok(m.includes('class="phero"')&&m.includes('data-tabs="offers-grid"')&&m.includes('aria-label="Nos engagements"'));assert.equal((m.match(/class="auto-card"/g)||[]).length,3);assert.ok(m.includes('commande/?offre=nom-de-domaine-gratuit')||m.includes('href="guides/"'));
 const s=html(pageOf('services/automatisation-ia/'));assert.ok(!s.includes('class="auto-card"'));assert.ok(s.includes('id="ready-title"')&&s.includes('href="../../automatisations/"'));});
test('guides: the domain guide is on sale, the video guide is announced as "Bientôt" without a price, checkout or order page',()=>{
 const m=main(pageOf('guides/'));assert.ok(m.includes('commande/?offre=nom-de-domaine-gratuit&amp;formule=guide'));assert.ok(m.includes('id="video-marketing-claude"')&&m.includes('Bientôt'));assert.ok(!m.includes('offre=video-marketing-claude'));assert.ok(!readFileSync('docs/pricing.js','utf8').includes('video-marketing-claude'));
 assert.ok(readFileSync('docs/sitemap.xml','utf8').includes('/guides/<'));});
test('formations: three course cards, three formulas, the guide teaser keeps its anchor',()=>{const m=main(pageOf('formations/'));assert.equal((m.match(/class="card course-card"/g)||[]).length,3);assert.equal((m.match(/<article class="plan/g)||[]).length,3);assert.ok(m.includes('id="nom-de-domaine-gratuit"'));});
test('the knowledge base names the order page and each automation page',()=>{
 const d=base.find(x=>x.id==='offer-catalogue');assert.match(d.fr,/\/automatisations\/relance-factures\//);assert.match(d.fr,/\/commande\//);assert.match(d.en,/\/commande\//);assert.equal(d.url,'https://dylanrakotonarivo.com/automatisations/');});
test('no purchased content leaks: no workflow JSON or guide text on the site',()=>{for(const p of pages)assert.doesNotMatch(html(p),/"nodes"\s*:|"connections"\s*:|GUIDE\.md/,p.path);});
