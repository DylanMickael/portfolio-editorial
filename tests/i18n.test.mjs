import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
const shape = (o, p = '') => typeof o !== 'object' || o === null ? [p + ':' + typeof o] : Array.isArray(o) ? [p + '[]' + o.length, ...o.flatMap((v, i) => shape(v, p + '.' + i))] : Object.keys(o).flatMap(k => shape(o[k], p + '.' + k));
for (const base of ['', 'catalogue.']) for (const l of ['en', 'mg']) test(`${base}${l} mirrors ${base}fr`, async () => {
  const fr = (await import(`../site/content/${base}fr.mjs`)).default, other = (await import(`../site/content/${base}${l}.mjs`)).default;
  assert.deepEqual(shape(other), shape(fr));
});
test('no price on the home page', async () => {
  const html = await readFile('dist/index.html', 'utf8');
  assert.doesNotMatch(html.replace(/<script[\s\S]*?<\/script>/g, ''), /\d[\d  ]* ?(Ar|€)\b/);
});
test('every page has hreflang and lang', async () => {
  for (const l of ['', 'en/']) { const h = await readFile(`dist/${l}services/index.html`, 'utf8'); assert.match(h, /hreflang="en"/); assert.doesNotMatch(h, /hreflang="mg"/); assert.match(h, new RegExp(`<html lang="${l ? l.slice(0, 2) : 'fr'}"`)); }
});
