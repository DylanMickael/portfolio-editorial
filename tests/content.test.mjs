import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {audit} from '../scripts/i18n-check.mjs';
import {formatRange,fullRange} from '../scripts/pricing.mjs';
const pricing=JSON.parse(readFileSync('pricing.json','utf8'));
test('every French string has an English version',async()=>assert.deepEqual((await audit()).missing,[]));
test('ranges are ordered and complete',()=>{for(const s of Object.values(pricing.services)){assert.equal(s.scopes.length,3);for(const [a,b] of s.scopes)assert.ok(a<b)}});
test('formats ranges in both languages and currencies',()=>{
 assert.equal(formatRange([2500000,8000000],'fr'),'2,5 à 8 M Ar');
 assert.equal(formatRange([800000,6000000],'fr'),'800 000 Ar à 6 M Ar');
 assert.equal(formatRange([800000,1200000],'en'),'MGA 800,000 to 1.2M');
 assert.equal(formatRange([2500000,8000000],'fr','EUR',5050),'500 à 1 580 €');
});
test('the published page has no unresolved token',()=>assert.doesNotMatch(readFileSync('docs/index.html','utf8'),/\{\{/));
test('the assistant base carries the prices of pricing.json',()=>{const d=JSON.parse(readFileSync('supabase/functions/portfolio-api/knowledge.json','utf8')).find(d=>d.id==='services');for(const s of Object.values(pricing.services))assert.ok(d.fr.includes(formatRange(fullRange(s.scopes),'fr')))});
