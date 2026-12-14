// Language, theme, menu, prices, catalogue filters, order and quote forms.
(() => {
 const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
 const dictionary = window.PORTFOLIO_EN || {}, pricing = window.PORTFOLIO_PRICING;
 const stored = k => { try { return localStorage.getItem(k); } catch { return null; } };
 const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

 // ---- Language: the French text of the page is the key of locales/en.json
 window.portfolioLang = new URLSearchParams(location.search).get('lang') || stored('portfolio-language') || 'fr';
 if (!['fr', 'en'].includes(window.portfolioLang)) window.portfolioLang = 'fr';
 const nb = s => s.replace(/ ([:;?!»%])/g, ' $1').replace(/« /g, '« ').replace(/(\d) (M Ar|Ar|€|000)/g, '$1 $2');
 window.t = s => window.portfolioLang === 'en' ? (dictionary[s] || s) : nb(s);
 const t = window.t;
 const metaDescription = $('meta[name="description"]').content;
 const texts = [], attrs = [];
 const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
 while (walker.nextNode()) {
  const node = walker.currentNode;
  if (node.parentElement?.closest('script,style,.language-toggle,[data-price],[data-eur],.chat-messages')) continue;
  const value = node.textContent.trim();
  if (value && dictionary[value]) texts.push({node, original: node.textContent, key: value});
 }
 $$('[alt],[aria-label],[placeholder]').forEach(el => {
  if (el.closest('.top__tools')) return;
  for (const name of ['alt', 'aria-label', 'placeholder']) { const original = el.getAttribute(name); if (original && dictionary[original]) attrs.push({el, name, original}); }
 });
 const languageButton = $('.language-toggle'), themeButton = $('.theme-toggle'), header = $('.top'), menu = $('.menu-toggle');
 const money = (v, cur = 'EUR') => window.formatPrice(v, window.portfolioLang, cur, pricing.rate);
 function prices() {
  $$('[data-price]').forEach(el => { const [k, i] = el.dataset.price.split(':'); el.textContent = money(pricing.services[k].packs[i], el.dataset.cur); });
  $$('[data-eur]').forEach(el => { const v = +el.dataset.eur; el.textContent = el.dataset.cur === 'MGA' ? money(Math.round(v * pricing.rate / 1000) * 1000, 'MGA') : (window.portfolioLang === 'fr' ? v + ' €' : '€' + v); });
 }
 function setTheme(value) {
  document.documentElement.dataset.theme = value; save('portfolio-theme', value);
  const dark = value === 'dark';
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.setAttribute('aria-label', t(dark ? 'Passer en mode clair' : 'Passer en mode sombre'));
  themeButton.querySelector('use').setAttribute('href', dark ? '#sun' : '#moon');
  $('meta[name="theme-color"]').content = dark ? '#0C0C0D' : '#F4F4F1';
 }
 function setMenu(open) {
  header.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', t(open ? 'Fermer le menu' : 'Ouvrir le menu'));
  document.documentElement.classList.toggle('menu-open', open);
 }
 menu.addEventListener('click', () => setMenu(!header.classList.contains('open')));
 document.addEventListener('keydown', e => { if (e.key === 'Escape' && header.classList.contains('open')) { setMenu(false); menu.focus(); } });
 $('#site-nav').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
 window.setPortfolioLanguage = lang => {
  window.portfolioLang = lang; document.documentElement.lang = lang; save('portfolio-language', lang);
  for (const {node, original, key} of texts) if (node.isConnected) node.textContent = lang === 'en' ? original.replace(key, dictionary[key]) : nb(original);
  for (const {el, name, original} of attrs) el.setAttribute(name, lang === 'en' ? dictionary[original] : original);
  languageButton.textContent = lang === 'en' ? 'FR' : 'EN';
  languageButton.setAttribute('aria-label', lang === 'en' ? 'Passer en français' : 'Switch to English');
  $('meta[property="og:locale"]').content = lang === 'en' ? 'en_GB' : 'fr_FR';
  $('meta[name="description"]').content = lang === 'en' ? (dictionary[metaDescription] || metaDescription) : metaDescription;
  setTheme(document.documentElement.dataset.theme || 'light'); setMenu(header.classList.contains('open')); prices();
  const url = new URL(location.href); if (lang === 'en') url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang'); history.replaceState(null, '', url);
  document.dispatchEvent(new CustomEvent('portfolio:language'));
 };
 languageButton.addEventListener('click', () => window.setPortfolioLanguage(window.portfolioLang === 'fr' ? 'en' : 'fr'));
 themeButton.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
 $('#year').textContent = new Date().getFullYear();

 // ---- Server calls (same contract as before: portfolio-api, actions chat and enquiry)
 async function api(body) {
  const r = await fetch(window.PORTFOLIO_API, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({...body, locale: window.portfolioLang}), signal: AbortSignal.timeout(30000)});
  const data = await r.json(); if (!r.ok) { const error = new Error(data.error || 'request_failed'); error.status = r.status; throw error; } return data;
 }
 window.portfolioApi = api;
 const orderRef = id => 'CMD-' + id.replace(/-/g, '').slice(0, 6).toUpperCase();
 const failure = err => t(err.status === 429 ? 'Trop de demandes rapprochées. Réessayez dans quelques minutes.' : 'Votre demande n’a pas pu être enregistrée. Réessayez ou écrivez-moi par e-mail.');
 const refLine = ref => `${t('Votre référence :')} ${ref}. ${t('Indiquez-la en motif de paiement.')}`;

 // ---- Catalogue filters
 $$('[data-filters]').forEach(box => {
  const cards = $$('.acard[data-metiers]'), state = {metiers: '', outils: ''}, count = $('.filter-count', box), empty = $('.filter-empty');
  const apply = () => { let n = 0; cards.forEach(c => { const ok = Object.keys(state).every(k => !state[k] || c.dataset[k].split(' ').includes(state[k])); c.hidden = !ok; if (ok) n++; }); count.textContent = n + ' ' + t(n > 1 ? 'automatisations' : 'automatisation'); empty.hidden = n > 0; };
  box.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; state[b.dataset.filter] = b.dataset.value; $$(`.chip[data-filter="${b.dataset.filter}"]`, box).forEach(x => x.setAttribute('aria-pressed', String(x === b))); apply(); });
  document.addEventListener('portfolio:language', apply); apply();
 });

 // ---- Order page: /commande/?offre=<slug>&formule=<modele|cle-en-main|guide>
 const order = $('.order-form');
 if (order) {
  const offers = window.PORTFOLIO_OFFERS, query = new URLSearchParams(location.search), slug = query.get('offre'), offer = Object.hasOwn(offers, slug || '') ? offers[slug] : null;
  if (offer) {
   const main = $('.order-main'), success = $('.order-success', main), error = $('.order-error', order), submit = $('[type=submit]', order), root = document.documentElement.dataset.root || '';
   const keys = Object.keys(offer.prices), names = {modele: 'Modèle seul', 'cle-en-main': 'Clé en main', guide: 'Guide PDF'};
   let formula = keys.includes(query.get('formule')) ? query.get('formule') : keys[keys.length - 1], requestId = crypto.randomUUID(), pending = false, lastPayload = null;
   $('.order-pick').hidden = true; main.hidden = false;
   const euro = v => `<strong data-eur="${v}"></strong><small data-eur="${v}" data-cur="MGA"></small>`;
   const render = () => {
    $('.order-product', main).textContent = t(offer.name);
    $$('.formula-choice', main).forEach(l => { const r = $('input', l), on = keys.includes(r.value); l.hidden = !on; r.checked = r.value === formula; if (on) $('.formula-price', l).innerHTML = euro(offer.prices[r.value]); });
    $('.order-formulas', main).hidden = keys.length < 2;
    $('.order-total', main).innerHTML = euro(offer.prices[formula]);
    $('.order-back', main).href = root + offer.page; prices();
   };
   $('.order-formulas', main).addEventListener('change', e => { formula = e.target.value; const u = new URL(location.href); u.searchParams.set('formule', formula); history.replaceState(null, '', u); render(); });
   document.addEventListener('portfolio:language', render); render();
   order.addEventListener('submit', async e => {
    e.preventDefault(); if (pending) return; if (!order.checkValidity()) { order.reportValidity(); return; }
    const f = new FormData(order), v = offer.prices[formula], ariary = Math.round(v * pricing.rate / 1000) * 1000, price = `${v} € (${window.formatPrice(ariary, 'fr')})`;
    const payload = {name: f.get('name'), email: f.get('email'), service: offer.service, phone: f.get('phone'), website: f.get('website')};
    const brief = `Commande : ${offer.name} — ${names[formula]} — ${price} — Pays : ${f.get('country')}`;
    const fingerprint = JSON.stringify([payload, brief]); if (lastPayload && lastPayload !== fingerprint) requestId = crypto.randomUUID(); lastPayload = fingerprint;
    pending = true; submit.disabled = true; submit.setAttribute('aria-busy', 'true'); submit.textContent = t('Envoi en cours…'); error.hidden = true;
    try {
     const ref = orderRef(requestId), data = await api({action: 'enquiry', requestId, ...payload, brief: `Réf. ${ref} — ${brief}`});
     if (!data.ok) throw Error('not_saved');
     order.hidden = true; $('.order-formulas', main).disabled = true;
     $('.order-ref', success).textContent = refLine(ref);
     $('.order-amount', success).textContent = `${t('Montant à payer :')} ${window.portfolioLang === 'fr' ? v + ' €' : '€' + v} (${money(ariary, 'MGA')})`;
     const card = $('.order-card', success); if (offer.checkout && (formula === 'modele' || formula === 'guide')) { card.href = offer.checkout; card.hidden = false; }
     $('.order-proof', success).href = 'https://wa.me/261328040860?text=' + encodeURIComponent(`Bonjour, voici la preuve de paiement de la commande ${ref}.`);
     success.hidden = false; $('h2', success).focus();
    } catch (err) { error.textContent = failure(err); error.hidden = false; }
    finally { pending = false; submit.disabled = false; submit.removeAttribute('aria-busy'); submit.textContent = t('Valider la commande'); }
   });
  }
 }

 // ---- Quote form
 const form = $('.quote-form');
 if (form) {
  const packNames = window.PORTFOLIO_PACKS, submit = $('[type=submit]', form), error = $('.form-error', form), estimateNote = $('.estimate', form), done = $('.done', form);
  let requestId = crypto.randomUUID(), pending = false, lastPayload = null, estimate = '';
  const note = () => { estimateNote.hidden = !estimate; if (estimate) { const [s, i] = estimate.split(':'); estimateNote.textContent = `${t('Votre choix :')} ${t(packNames[s][i])}, ${t('à partir de')} ${money(pricing.services[s].packs[i])} (${money(pricing.services[s].packs[i], 'MGA')})`; } };
  document.addEventListener('portfolio:language', note);
  form.addEventListener('change', e => { if (e.target.name === 'service' && estimate && estimate.split(':')[0] !== e.target.value) { estimate = ''; note(); } });
  const query = new URLSearchParams(location.search), asked = query.get('service'), pack = query.get('pack');
  if (Object.hasOwn(packNames, asked || '')) {
   $(`[name=service][value=${asked}]`, form).checked = true;
   if (/^[0-2]$/.test(pack || '')) { estimate = asked + ':' + pack; note(); }
   const subject = query.get('sujet'); if (subject) $('[name=brief]', form).value = subject.slice(0, 300) + '\n';
  }
  form.addEventListener('submit', async e => {
   e.preventDefault(); if (pending) return;
   if (!$('[name=service]:checked', form)) { error.textContent = t('Choisissez un besoin pour continuer.'); error.hidden = false; $('.choices input', form).focus(); return; }
   if (!form.checkValidity()) { error.hidden = true; form.reportValidity(); return; }
   const f = new FormData(form), payload = {name: f.get('name'), email: f.get('email'), service: f.get('service'), brief: f.get('brief'), timeline: f.get('timeline'), budget: f.get('budget'), organisation: f.get('organisation'), phone: f.get('phone'), estimate, website: f.get('website')};
   const fingerprint = JSON.stringify(payload); if (lastPayload && lastPayload !== fingerprint) requestId = crypto.randomUUID(); lastPayload = fingerprint;
   pending = true; submit.disabled = true; submit.setAttribute('aria-busy', 'true'); submit.textContent = t('Envoi en cours…'); error.hidden = true;
   try {
    const ref = orderRef(requestId), data = await api({action: 'enquiry', requestId, ...payload, brief: `Réf. ${ref} — ${payload.brief || ''}`});
    if (!data.ok) throw Error('not_saved');
    $$('.choices,.field,.more-fields,.estimate,.small', form).forEach(n => { n.hidden = true; }); submit.hidden = true;
    $('.order-ref', done).textContent = refLine(ref); done.hidden = false; $('h2', done).focus();
   } catch (err) { error.textContent = failure(err); error.hidden = false; }
   finally { pending = false; submit.disabled = false; submit.removeAttribute('aria-busy'); submit.textContent = t('Envoyer ma demande'); }
  });
  $('.again', form).addEventListener('click', () => { form.reset(); estimate = ''; note(); requestId = crypto.randomUUID(); lastPayload = null; $$('.choices,.field,.more-fields,.small', form).forEach(n => { n.hidden = false; }); submit.hidden = false; done.hidden = true; $('.choices input', form).focus(); });
 }
 window.setPortfolioLanguage(window.portfolioLang);
})();
