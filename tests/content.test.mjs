import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {audit} from '../scripts/i18n-check.mjs';
import {formatPrice} from '../scripts/pricing.mjs';
import {pages} from '../scripts/pages.mjs';
const pricing=JSON.parse(readFileSync('pricing.json','utf8'));
const base=JSON.parse(readFileSync('supabase/functions/portfolio-api/knowledge.json','utf8'));
const file=p=>p.path===''||p.path.endsWith('/')?p.path+'index.html':p.path;
const html=p=>readFileSync('docs/'+file(p),'utf8');
test('every French string has an English version',async()=>assert.deepEqual((await audit()).missing,[]));
test('prices follow the bracket: 699 000 to 2 M Ar, training below',()=>{for(const [k,s] of Object.entries(pricing.services)){assert.equal(s.packs.length,3);s.packs.forEach((v,i)=>{if(i)assert.ok(v>s.packs[i-1]);k==='training'?assert.ok(v<699000):assert.ok(v>=699000&&v<=2000000);});}});
test('formats prices in both languages and currencies',()=>{
 assert.equal(formatPrice(699000,'fr'),'699 000 Ar');assert.equal(formatPrice(1200000,'en'),'MGA 1,200,000');assert.equal(formatPrice(699000,'fr','EUR',5050),'140 €');
});
test('no page has an unresolved token or site-root link',()=>{for(const p of pages){assert.doesNotMatch(html(p),/\{\{/,p.path);assert.doesNotMatch(html(p),/"@\//,p.path);}});
test('every internal link, image and script of every page exists',()=>{
 for(const p of pages)for(const m of html(p).matchAll(/(?:href|src|data-image)="([^"#]+)"/g)){
  const u=m[1].split(/[?#]/)[0];if(/^(https?:|mailto:|data:)/.test(u)||!u)continue;
  const at=u.startsWith('/portfolio-editorial/')?u.slice('/portfolio-editorial/'.length):join(dirname(file(p)),u);
  const target=join('docs',at,u.endsWith('/')?'index.html':'');assert.ok(existsSync(target),`${p.path||'accueil'} -> ${u}`);
 }});
test('every page has one h1, its own title, description and canonical address',()=>{
 const seen=new Set();for(const p of pages){const h=html(p);assert.equal((h.match(/<h1\b/g)||[]).length,1,p.path);assert.ok(!seen.has(p.title));seen.add(p.title);assert.ok(p.description.length>20);if(p.path!=='404.html')assert.ok(h.includes(`rel="canonical" href="https://dylanmickael.github.io/portfolio-editorial/${p.path}"`));}});
test('no rounded corner, two families and one vermilion',()=>{const css=readFileSync('site.css','utf8');assert.deepEqual([...css.matchAll(/border-radius:([^;}]+)/g)].map(m=>m[1]).filter(v=>v!=='0'),[]);
 assert.deepEqual([...css.matchAll(/@font-face\{font-family:(\w+)/g)].map(m=>m[1]),['Archivo','Host']);assert.match(css,/--bg:#f2efe8;.*--accent:#ff4a12/);
 for(const f of ['site.css','src/layout.html','scripts/pages.mjs','points.js','favicon.svg'])assert.doesNotMatch(readFileSync(f,'utf8'),/bodoni|tiktok|#0f4a35|#1f3bff|#0c1a4b|#ffd166|#f6c945/i,f);});
test('the menu offers the quote and the chat shows a mark, not a photo',()=>{for(const p of pages){assert.match(html(p),/<nav id="site-nav"[^>]*>.*class="nav-quote".*<\/nav><div class="header-tools"/);assert.doesNotMatch(html(p),/dylan-avatar/);assert.equal((html(p).match(/class="chat-mark"/g)||[]).length,2);}});
test('rules stay thin',()=>{const css=readFileSync('site.css','utf8');assert.deepEqual([...css.matchAll(/(?:border[a-z-]*|outline):([\d.]+)px solid/g)].map(m=>+m[1]).filter(v=>v>2),[]);assert.doesNotMatch(css,/border(?:-top|-bottom|-left|-block)?:1px solid/);});
test('pages balance text and pictures',()=>{for(const p of pages.filter(p=>!/^(questions|contact|404)/.test(p.path))){const m=html(p).match(/<main[\s\S]*<\/main>/)[0],words=m.replace(/<[^>]+>/g,' ').trim().split(/\s+/).length,pics=(m.match(/<img|<canvas/g)||[]).length;const [min,max]=p.path===''?[500,920]:[40,560];assert.ok(words>=min&&words<=max,`${p.path||'accueil'} ${words} mots`);assert.ok(pics>=1,p.path);}});
test('the home page previews every page of the site',()=>{const m=html(pages[0]).match(/<main[\s\S]*<\/main>/)[0];for(const p of pages.filter(p=>p.path&&p.path!=='404.html'))assert.ok(m.includes(`href="${p.path}"`)||m.includes(`href="${p.path}?`),p.path);});
test('prices stay where people look for them: none on the home page, one per service, three on each service page',()=>{for(const p of pages){const n=(html(p).match(/<main[\s\S]*<\/main>/)[0].match(/data-price=/g)||[]).length,want=p.service?3:p.path==='services/'?5:0;assert.equal(n,want,p.path||'accueil');}assert.doesNotMatch(html(pages[0]).match(/<main[\s\S]*<\/main>/)[0],/\d Ar\b/);});
test('price bars share one scale, from 0 to 2 000 000 Ar',()=>{for(const p of pages.filter(p=>p.service)){const w=[...html(p).matchAll(/--w:([\d.]+)%/g)].map(m=>+m[1]);assert.deepEqual(w,pricing.services[p.service.key].packs.map(v=>+(v/20000).toFixed(2)));}});
test('the menu button is an icon with a name',()=>{for(const p of pages)assert.match(html(p),/<button class="menu-toggle"[^>]*aria-label="Ouvrir le menu"><svg[\s\S]*?<\/svg><\/button>/);});
test('the assistant base carries the prices of pricing.json',()=>{const d=base.find(d=>d.id==='services');for(const s of Object.values(pricing.services))for(const v of s.packs)assert.ok(d.fr.includes(formatPrice(v,'fr')))});
test('every page cited by the assistant exists',()=>{for(const d of base){const path=d.url.match(/portfolio-editorial\/(.*)$/)?.[1];assert.ok(path===undefined||pages.some(p=>p.path===path),d.id+' '+d.url);}});
