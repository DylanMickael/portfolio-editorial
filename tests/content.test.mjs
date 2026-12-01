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
test('no rounded corner and no blue',()=>{const css=readFileSync('site.css','utf8');assert.deepEqual([...css.matchAll(/border-radius:([^;}]+)/g)].map(m=>m[1]).filter(v=>v!=='0'),[]);
 for(const f of ['site.css','src/layout.html','scripts/pages.mjs','points.js','favicon.svg'])for(const [,h] of readFileSync(f,'utf8').matchAll(/#([0-9a-f]{6})\b/gi)){const [r,g,b]=h.match(/../g).map(x=>parseInt(x,16));assert.ok(!(b>r+20&&b>g+12),`${f} #${h}`);}});
test('the assistant base carries the prices of pricing.json',()=>{const d=base.find(d=>d.id==='services');for(const s of Object.values(pricing.services))for(const v of s.packs)assert.ok(d.fr.includes(formatPrice(v,'fr')))});
test('every page cited by the assistant exists',()=>{for(const d of base){const path=d.url.match(/portfolio-editorial\/(.*)$/)?.[1];assert.ok(path===undefined||pages.some(p=>p.path===path),d.id+' '+d.url);}});
