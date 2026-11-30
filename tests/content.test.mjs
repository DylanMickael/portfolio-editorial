import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {audit} from '../scripts/i18n-check.mjs';
import {formatPrice} from '../scripts/pricing.mjs';
const pricing=JSON.parse(readFileSync('pricing.json','utf8'));
test('every French string has an English version',async()=>assert.deepEqual((await audit()).missing,[]));
test('prices follow the bracket: 699 000 to 2 M Ar, training below',()=>{for(const [k,s] of Object.entries(pricing.services)){assert.equal(s.packs.length,3);s.packs.forEach((v,i)=>{if(i)assert.ok(v>s.packs[i-1]);k==='training'?assert.ok(v<699000):assert.ok(v>=699000&&v<=2000000);});}});
test('formats prices in both languages and currencies',()=>{
 assert.equal(formatPrice(699000,'fr'),'699 000 Ar');assert.equal(formatPrice(1200000,'en'),'MGA 1,200,000');assert.equal(formatPrice(699000,'fr','EUR',5050),'140 €');
});
test('the published page has no unresolved token',()=>assert.doesNotMatch(readFileSync('docs/index.html','utf8'),/\{\{/));
test('the assistant base carries the prices of pricing.json',()=>{const d=JSON.parse(readFileSync('supabase/functions/portfolio-api/knowledge.json','utf8')).find(d=>d.id==='services');for(const s of Object.values(pricing.services))for(const v of s.packs)assert.ok(d.fr.includes(formatPrice(v,'fr')))});
test('every page anchor cited by the assistant exists',()=>{const html=readFileSync('index.html','utf8');for(const d of JSON.parse(readFileSync('supabase/functions/portfolio-api/knowledge.json','utf8'))){const id=d.url.match(/portfolio-editorial\/#(.+)$/)?.[1];if(id)assert.ok(html.includes(`id="${id}"`),`${d.id}: #${id}`);}});
