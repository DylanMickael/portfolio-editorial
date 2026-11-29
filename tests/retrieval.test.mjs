import test from 'node:test';
import assert from 'node:assert/strict';
import {retrieve} from '../supabase/functions/portfolio-api/retrieval.ts';
import {readFileSync} from 'node:fs';
const docs=JSON.parse(readFileSync(new URL('../supabase/functions/portfolio-api/knowledge.json',import.meta.url)));
test('retrieves the delivered websites in French',()=>assert.ok(retrieve('Quels sites web a-t-il réalisés ?',docs,'fr').some(d=>d.id==='websites')));
test('retrieves ADES for a technical question',()=>assert.equal(retrieve('ADES harnais multi-agent MCP',docs,'en')[0].id,'ades'));
test('retrieves documented training offers in English',()=>assert.ok(retrieve('Does he offer training for our team?',docs,'en').some(d=>d.id==='services')));
test('does not invent sources for an unrelated question',()=>assert.equal(retrieve('Recette de spaghetti carbonara ?',docs,'fr').length,0));
test('keeps internal and national HIU results distinct',()=>{const d=retrieve('HIU première place',docs,'fr').find(d=>d.id==='awards');assert.ok(d);assert.match(d.fr,/première place à la sélection interne ENI/);assert.match(d.fr,/deuxième place en finale nationale/)});

test('retrieves named websites for the visitor English phrasing',()=>assert.equal(retrieve('Which websites has Dylan built?',docs,'en')[0].id,'websites'));
