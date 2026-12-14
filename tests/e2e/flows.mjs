// End-to-end check of the order, quote and chat flows against a stubbed portfolio-api (nothing reaches production).
// Needs Playwright: PLAYWRIGHT=/path/to/playwright/index.mjs node tests/e2e/flows.mjs <base url of a served dist/>
import assert from 'node:assert/strict';
const {chromium} = await import(process.env.PLAYWRIGHT || '/home/ubuntu/agentic-workspace/node_modules/playwright/index.mjs');
const base = process.argv[2] || 'http://localhost:4571/';
const b = await chromium.launch(), p = await b.newPage(), calls = [];
await p.route('**/functions/v1/portfolio-api', async route => {
  const body = route.request().postDataJSON(); calls.push(body);
  await route.fulfill({status: 200, contentType: 'application/json', headers: {'access-control-allow-origin': '*'}, body: JSON.stringify(body.action === 'chat' ? {answer: 'Réponse de test', sources: []} : {ok: true, reference: body.requestId})});
});
// Order
await p.goto(base + 'commande/?offre=devis-pdf&formule=cle-en-main');
await p.fill('.order-form [name=name]', 'Test Client'); await p.fill('.order-form [name=email]', 'test@example.com'); await p.selectOption('.order-form [name=country]', 'France');
await p.click('.order-form [type=submit]'); await p.waitForSelector('.order-success:not([hidden])');
let o = calls.pop();
assert.equal(o.action, 'enquiry'); assert.equal(o.service, 'automation'); assert.match(o.requestId, /^[0-9a-f-]{36}$/);
assert.match(o.brief, /^Réf\. CMD-[0-9A-F]{6} — Commande : Devis PDF généré depuis un formulaire — Clé en main — 249 € \(1 240 000 Ar\) — Pays : France$/);
const shown = await p.textContent('.order-success .order-ref'); assert.match(shown, /CMD-[0-9A-F]{6}/);
for (const x of ['032 80 408 60', '034 50 156 58']) assert.ok((await p.textContent('.order-success')).includes(x));
assert.match(await p.getAttribute('.order-proof', 'href'), /^https:\/\/wa\.me\/261328040860\?text=/);
// Guide order
await p.goto(base + 'commande/?offre=nom-de-domaine-gratuit&formule=guide');
await p.fill('.order-form [name=name]', 'Test'); await p.fill('.order-form [name=email]', 'test@example.com'); await p.click('.order-form [type=submit]'); await p.waitForSelector('.order-success:not([hidden])');
o = calls.pop(); assert.equal(o.service, 'training'); assert.match(o.brief, /Guide PDF — 9 €/);
// Quote
await p.goto(base + 'contact/?service=presence&pack=1');
await p.fill('.quote-form [name=brief]', 'Je voudrais un site pour mon activité.'); await p.fill('.quote-form [name=name]', 'Test'); await p.fill('.quote-form [name=email]', 'test@example.com');
await p.click('.quote-form [type=submit]'); await p.waitForSelector('.quote-form .done:not([hidden])');
o = calls.pop(); assert.equal(o.service, 'presence'); assert.equal(o.estimate, 'presence:1'); assert.match(o.brief, /^Réf\. CMD-[0-9A-F]{6} — Je voudrais/); assert.equal(o.locale, 'fr');
for (const k of ['name', 'email', 'service', 'brief', 'timeline', 'budget', 'organisation', 'phone', 'estimate', 'website', 'requestId']) assert.ok(k in o, k);
// Chat
await p.goto(base); await p.click('.chat-launcher'); await p.fill('#chat-question', 'Combien coûte un site ?'); await p.press('#chat-question', 'Enter');
await p.waitForSelector('.chat-message.assistant:nth-of-type(3)', {timeout: 5000}).catch(() => {});
assert.ok((await p.textContent('.chat-messages')).includes('Réponse de test')); o = calls.pop(); assert.equal(o.action, 'chat');
// English
await p.goto(base + 'services/?lang=en'); assert.match(await p.textContent('h1'), /Five ways to help/); assert.equal(await p.getAttribute('html', 'lang'), 'en');
console.log('e2e ok', calls.length === 0); await b.close();
