// Every page of the site, assembled from ui.mjs components. One call per locale.
import { esc, rich, icon, lab, btn, lnk, deco, h2, ckList, pageHead, locList, plans, faq, endCta, cover, card, lp, ar, eur, setLoc, mockup, carousel, steps4, twoDoors, money } from './ui.mjs';
import { layout } from './layout.mjs';
import { SITE, CONTACT, SERVICES, FORMATIONS, FORMATION_PACKS, GUIDES, TEMPLATES, WORKS, eurFromAr, arFromEur, catalogItems } from './content/data.mjs';

const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');
const price2 = (e, a) => `${eur(e)} <small>· ${ar(a)}</small>`;
const wa = text => `https://wa.me/${CONTACT.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export function buildPages(l, t, cat) {
  setLoc(l);
  const pages = [];
  const P = (path, opts) => pages.push({ path, html: layout({ l, t, path, ...opts }) });
  const sv = t.services, sh = t.shop, fo = t.formations, wk = t.works;
  const person = { '@type': 'Person', '@id': SITE + '#dylan', name: 'Dylan Mickaël Rakotonarivo', jobTitle: t.meta.jobTitle, url: SITE, image: SITE + 'assets/profil-dylan.webp', address: { '@type': 'PostalAddress', addressCountry: 'MG' }, sameAs: [CONTACT.github, CONTACT.linkedin, CONTACT.facebook] };
  const crumbLd = items => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + lp(path).replace(/^\//, '') })) });
  const home = [t.common.home, '/'];

  // Products of the shop, in one list (formations, guides, automations).
  const products = [
    ...FORMATIONS.map(f => ({ kind: 'formation', slug: f.slug, glow: f.glow, img: `/assets/cover-${f.slug}.webp`, name: fo.items[f.slug].name, text: fo.items[f.slug].promise, kicker: `${sh.formationKind} · ${fill(fo.hours, { n: f.hours })}`, from: [eurFromAr(FORMATION_PACKS[0]), FORMATION_PACKS[0]] })),
    ...GUIDES.map(g => ({ kind: 'guide', slug: g.slug, glow: g.glow, img: g.cover, name: sh.guides[g.slug].name, text: sh.guides[g.slug].description, kicker: `${sh.guideKind} · ${fill(sh.pagesLabel, { n: g.pages })}`, from: [g.price, arFromEur(g.price)] })),
    ...TEMPLATES.map(x => { const c = cat.find(c => c.slug === x.slug); return { kind: 'template', slug: x.slug, glow: x.glow, shot: x.shot, name: c.short, text: c.result, kicker: sh.templateKind, from: [x.price[0], arFromEur(x.price[0])] }; }),
  ];
  const prodCard = p => card({ href: lp(`/boutique/${p.slug}/`), cv: { kicker: p.kicker, title: p.name, glow: p.glow, img: p.img, shot: p.shot }, title: p.name, text: p.text, price: `${t.common.from.toLowerCase()} ${eur(p.from[0])}<small>${ar(p.from[1])}</small>` });

  // ---------- Home (v5: landing page + personal brand, see ux/06-concept-v5.md) ----------
  const V = t.v5, H = t.home;
  const shotsWall = [['miel-desktop-720', 'wf-clients-google-maps', 'ades-workbench-720', 'wf-avis-google'], ['wf-prospects-crm', 'jk-desktop-720', 'wf-onboarding-client', 'gazela-desktop-720'], ['ades-knowledge-720', 'wf-devis-pdf', 'miel-page-720', 'wf-rendez-vous-rappels'], ['wf-publication-reseaux', 'ades-terminal-720', 'wf-support-email-ia', 'jk-page-720']];
  const wall = `<div class="vw" aria-hidden="true"><div class="vw-in">${shotsWall.map((col, i) => `<div class="vw-c" style="--d:${[38, 46, 42, 50][i]}s">${[...col, ...col].map(f => `<img src="/assets/${f}.webp" width="720" height="450" alt="" loading="${i < 2 ? 'eager' : 'lazy'}">`).join('')}</div>`).join('')}</div></div>`;
  const svc = k => SERVICES.find(x => x.slug === k).packs[0];
  const maps = TEMPLATES.find(x => x.slug === 'clients-google-maps');
  const DOORS = [
    { k: 'found', img: '/assets/jk-desktop.webp', u: 'jk-glow.com', price: money(eurFromAr(svc('site-web')), svc('site-web'), V.from), to: '/services/site-web/' },
    { k: 'chosen', img: '/assets/wf-clients-google-maps.webp', u: 'n8n · clients Google Maps', price: money(maps.price[0], arFromEur(maps.price[0]), V.from), to: '/boutique/clients-google-maps/' },
    { k: 'time', img: '/assets/ades-workbench.webp', u: 'ades · workspace', price: money(eurFromAr(svc('automatisation-ia')), svc('automatisation-ia'), V.from), to: '/services/automatisation-ia/' },
    { k: 'start', img: '/assets/soutenance-jury.webp', u: 'dylanrakotonarivo.com', price: money(eurFromAr(svc('accompagnement')), svc('accompagnement'), V.from), to: '/services/accompagnement/' },
  ];
  const g0 = GUIDES[0], G0 = sh.guides[g0.slug];
  const shopTile = (p, cls = '') => `<a class="mc vb-t ${cls}" href="${lp(`/boutique/${p.slug}/`)}"><div class="vb-v${p.shot ? ' sh' : ' cvr'}" style="--g:${p.glow}">${p.shot ? `<img src="${p.shot}" width="1200" height="750" alt="" loading="lazy">` : `<img src="${p.img}" width="600" height="849" alt="" loading="lazy">`}</div><div class="vb-x"><span class="vb-k">${esc(p.kicker)}</span><h3>${esc(p.name)}</h3><p>${esc(p.text)}</p>${money(p.from[0], p.from[1], p.kind === 'formation' || p.kind === 'template' ? t.common.from : '')}</div></a>`;
  const pick = s => products.find(p => p.slug === s);
  const fan = [['cyber.webp', 555, 695], ['slam.webp', 542, 720], ['gameload.webp', 600, 800], ['hajaina.webp', 1440, 900], ['facebook-0-720.webp', 720, 514]];
  const events = [['cyber.webp', 555, 695], ['slam.webp', 542, 720], ['facebook-0.webp', 960, 685], ['voice.webp', 590, 393], ['gameload.webp', 600, 800], ['soutenance-jury-carre.webp', 1280, 1280]].map(([f, w, h], i) => ({ img: `/assets/${f}`, w, h, cap: H.events[i] }));
  P('/', {
    title: t.meta.homeTitle, description: t.meta.homeDesc, nav: '',
    jsonld: [person, { '@type': 'WebSite', '@id': SITE + '#site', url: SITE, name: t.meta.siteName, inLanguage: l, publisher: { '@id': SITE + '#dylan' } }, { '@type': 'ProfessionalService', name: t.meta.siteName, url: SITE, areaServed: 'Worldwide', founder: { '@id': SITE + '#dylan' }, email: CONTACT.email }],
    body: `<section class="vh"><div class="glow a"></div><div class="dots"></div><div class="w vh-g">
 <div class="vh-t">
  <h1 data-split>${V.h1}</h1>
  <p class="sub" data-up>${esc(V.sub)}</p>
  <div class="cta" data-up>${btn(V.cta1, lp('/contact/'))}${btn(V.cta2, lp('/boutique/'), 's')}</div>
  <ul class="vh-st" data-up>${V.stats.map(([n, x]) => `<li><b data-count="${n}">${n}</b><span>${esc(x)}</span></li>`).join('')}</ul>
 </div>
 <div class="vh-v">${wall}<figure class="vh-ph"><span class="vh-sun" aria-hidden="true"></span><img src="/assets/profil-dylan.webp" width="640" height="800" alt="${esc(V.photoAlt)}" fetchpriority="high">${V.roles.map((r, i) => `<span class="vh-tag t${i}" aria-hidden="true"><i></i>${esc(r)}</span>`).join('')}</figure></div>
</div>
<div class="w vh-live" data-up><span>${esc(V.liveLabel)}</span>${WORKS.map(w => `<a href="${lp(`/realisations/${w.slug}/`)}">${esc(wk.items[w.slug].name)}</a>`).join('')}</div></section>

<section class="sec vs" id="services"><div class="w"><div class="vs-h">${lab(V.pillLabel)}${h2(esc(V.pillTitle))}<p>${esc(V.pillSub)}</p></div>
 <div class="vs-g"><ol class="vs-l">${DOORS.map((d, i) => { const D = V.doors[d.k]; return `<li class="vs-i" data-i="${i}"><img class="vs-m" src="${d.img}" width="1440" height="900" alt="" loading="lazy"><span class="vs-p">${esc(D.tag)}</span><h3>${esc(D.q)}</h3><p>${esc(D.a)}</p><ul>${D.gets.map(g => `<li>${icon('ck')}${esc(g)}</li>`).join('')}</ul><div class="vs-f">${d.price}${lnk(D.more, lp(d.to))}</div></li>`; }).join('')}</ol>
 <div class="vs-v" aria-hidden="true"><div class="vs-s"><div class="vs-fr"><div class="vs-bar"><i></i><i></i><i></i><span id="vsu">${DOORS[0].u}</span></div><div class="vs-im">${DOORS.map((d, i) => `<img src="${d.img}" data-u="${d.u}" width="1440" height="900" alt=""${i ? ' loading="lazy"' : ' class="on"'}>`).join('')}</div></div></div></div></div></div></section>

<section class="sec va" id="realisations"><div class="w va-h"><div>${lab(V.worksLabel)}${h2(esc(V.worksTitle))}<p>${esc(V.worksSub)}</p></div><div class="va-n"><button type="button" class="btn s ic" data-va="-1" aria-label="${esc(H.prev)}">${icon('ar')}</button><button type="button" class="btn s ic" data-va="1" aria-label="${esc(H.next)}">${icon('ar')}</button></div></div>
 <div class="va-t" id="vat">${WORKS.map(w => { const W = wk.items[w.slug]; return `<button type="button" class="va-c" data-dlg="dlg-${w.slug}" aria-haspopup="dialog"><img src="${w.mobile}" width="585" height="1266" alt="" loading="lazy"><span class="va-o"><small>${esc(W.sector)}</small><b>${esc(W.name)}</b><em>${esc(V.open)}${icon('pl')}</em></span></button>`; }).join('')}</div>
 ${WORKS.map(w => { const W = wk.items[w.slug]; return `<dialog class="vd" id="dlg-${w.slug}" aria-label="${esc(W.name)}"><div class="vd-in"><button type="button" class="ico vd-x" data-close aria-label="${esc(V.close)}">${icon('x')}</button><small>${esc(W.sector)}</small><h3>${esc(W.name)}</h3><img src="${w.img}" width="1440" height="900" alt="${esc(W.alt || '')}" loading="lazy"><div class="vd-g"><div><b>${esc(V.need)}</b><p>${esc(W.need)}</p></div><div><b>${esc(V.answer)}</b><p>${esc(W.answer)}</p></div></div><div class="tags">${w.tools.map(x => `<span class="tag m">${esc(x)}</span>`).join('')}</div><div class="cta">${btn(V.read, lp(`/realisations/${w.slug}/`))}${w.url ? btn(V.visit, w.url, 's', ' rel="noopener" target="_blank"') : ''}</div></div></dialog>`; }).join('')}
</section>

<section class="sec vb" id="boutique"><div class="w"><div class="vs-h">${lab(V.shopLabel)}${h2(esc(V.shopTitle))}<p>${esc(V.shopSub)}</p></div>
 <div class="vb-g">
  <a class="mc vb-t vb-hero" href="${lp(`/boutique/${g0.slug}/`)}"><span class="vb-new">${esc(V.launch)}</span><div class="vb-v cvr" style="--g:${g0.glow}"><img src="${g0.cover}" width="600" height="849" alt="" loading="lazy"><img src="${g0.previews[0]}" width="600" height="849" alt="" loading="lazy"></div><div class="vb-x"><span class="vb-k">${esc(sh.guideKind)} · ${esc(fill(sh.pagesLabel, { n: g0.pages }))}</span><h3>${esc(G0.name)}</h3><p>${esc(G0.description)}</p><div class="vb-f">${money(g0.price, arFromEur(g0.price))}<span class="btn p">${esc(V.banner.cta)}</span></div></div></a>
  ${shopTile(pick('clients-google-maps'), 'vb-w')}
  ${shopTile(pick('video-marketing-claude'))}
  ${shopTile(pick('agents-ia'))}
  <div class="mc vb-t vb-pay"><div class="vb-x"><span class="vb-k">${esc(H.payLabel)}</span><h3>${esc(V.payTitle)}</h3><p>${esc(V.payText)}</p><div class="pays">${H.payMethods.map(m => `<span>${esc(m[0])}<small>${esc(m[1])}</small></span>`).join('')}</div>${lnk(H.howMore, lp('/paiement/'))}</div></div>
 </div><p style="margin-top:32px">${lnk(V.shopAll, lp('/boutique/'))}</p></div></section>

<section class="sec vt" id="deroule"><div class="w vt-g"><div class="vt-h">${lab(V.howLabel)}${h2(esc(V.howTitle))}
  <div class="seg" role="tablist" id="seg"><span class="th" id="segth"></span>${H.howTabs.map((x, i) => `<button role="tab" type="button" aria-selected="${i === 0}" data-v="${i}">${esc(x)}</button>`).join('')}</div></div>
 <div class="vt-r">${H.how.map((list, i) => `<ol class="vtl" data-day="${i}"${i ? ' hidden' : ''}><span class="vtl-p" aria-hidden="true"></span>${list.map(s => `<li><span class="vtl-d" aria-hidden="true"></span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p>${s[2] ? `<span class="tag m">${esc(s[2])}</span>` : ''}</li>`).join('')}</ol>`).join('')}</div></div></section>

<section class="sec vm" id="qui"><div class="w vm-g">
 <div class="vf" aria-hidden="true">${fan.map(([f, w, h], i) => `<img class="vf-c" style="--i:${i - 2};--y:${Math.abs(i - 2)};z-index:${5 - Math.abs(i - 2)}" src="/assets/${f}" width="${w}" height="${h}" alt="" loading="lazy">`).join('')}</div>
 <div>${lab(V.meLabel)}${h2(esc(V.meTitle))}<p class="sub" style="margin-top:22px">${esc(V.meText)}</p>
  <dl class="vm-f">${V.meFacts.map(([k, x]) => `<div><dt>${esc(k)}</dt><dd>${esc(x)}</dd></div>`).join('')}</dl>
  <p style="margin-top:26px">${lnk(V.meMore, lp('/a-propos/'))}</p></div></div></section>

${faq({ label: t.common.faqLabel, title: esc(H.faqTitle), sub: `[${H.faqMore}](/questions/)`, items: H.faq })}

${twoDoors({ a: { title: V.endTitle, text: V.endText, action: btn(V.cta1, lp('/contact/')) }, b: { ...H.endB, action: btn(V.cta2, lp('/boutique/'), 's') }, big: H.endBig })}`,
  });

  // ---------- Services hub ----------
  const methodBlock = `<section class="sec t0" id="methode"><div class="w day" style="padding:0 var(--pad)"><div class="w g2" style="padding:0"><div>${lab(t.method.label)}${h2(t.method.title)}<p style="margin-top:20px">${esc(t.method.sub)}</p></div><div class="tl">${t.method.steps.map(s => `<div class="r"><span class="h">${s[0]}</span><span class="x">${esc(s[1])}<small>${esc(s[2])}</small></span><span class="d g">${esc(s[3])}</span></div>`).join('')}</div></div></div></section>`;
  P('/services/', {
    title: sv.hubTitle, description: sv.hubDesc, nav: 'services', jsonld: [person, crumbLd([home, [sv.hubLabel, '/services/']])],
    body: `${pageHead({ crumbs: [[t.common.home, lp('/')], [sv.hubLabel]], label: sv.hubLabel, title: sv.hubTitle, sub: sv.hubSub, actions: btn(t.common.quote, lp('/contact/')) })}
<section class="sec t0"><div class="w">${lab(sv.hubListLabel)}${locList(SERVICES.map(s => ({ href: lp(`/services/${s.slug}/`), k: eur(eurFromAr(s.packs[0])), small: t.common.from.toLowerCase(), ar: ar(s.packs[0]), title: sv.items[s.slug].name, text: `${sv.items[s.slug].promise} ${sv.items[s.slug].lead}` })))}
<div class="pilot"><div><h3>${esc(sv.shopRow.title)}</h3><p>${esc(sv.shopRow.text)}</p></div>${btn(sv.shopRow.cta, lp('/boutique/'))}</div><p class="note">${esc(t.common.taxNote)}</p></div></section>
${methodBlock}
${faq({ label: t.common.faqLabel, title: t.questions.groups[0], items: t.generalFaq })}
${endCta({ title: t.home.endTitle, text: t.home.endText, actions: btn(t.common.quote, lp('/contact/')), big: sv.hubLabel })}`,
  });

  // ---------- Service pages ----------
  SERVICES.forEach((s, si) => {
    const it = sv.items[s.slug];
    const packs = it.packs.map(([name, who, items], i) => ({ name, who, priceLabel: t.common.from, price: eur(eurFromAr(s.packs[i])), unit: '', alt: ar(s.packs[i]), items, rec: i === 1 ? sv.recommended : '', cta: sv.choose, href: lp(`/contact/?service=${s.key}&pack=${i}`) }));
    P(`/services/${s.slug}/`, {
      title: `${it.name} · ${it.promise}`, description: it.desc, nav: 'services',
      jsonld: [person, crumbLd([home, [sv.hubLabel, '/services/'], [it.name, `/services/${s.slug}/`]]), { '@type': 'Service', name: it.name, description: it.lead, provider: { '@id': SITE + '#dylan' }, areaServed: 'MG', offers: s.packs.map((p, i) => ({ '@type': 'Offer', name: it.packs[i][0], price: p, priceCurrency: 'MGA' })) }],
      body: `${pageHead({ crumbs: [[t.common.home, lp('/')], [sv.hubLabel, lp('/services/')], [it.name]], label: it.name, title: esc(it.promise), sub: it.lead, actions: btn(t.common.quote, lp(`/contact/?service=${s.key}`)) + btn(sv.packsLabel, '#formules', 's') })}
<section class="sec t0"><div class="w">${(() => { const W = WORKS.find(x => x.slug === s.works[0]); return mockup({ img: s.img, mobile: W.mobile, url: s.works[0] === 'ades' ? '' : W.url, alt: '', lazy: false }); })()}</div></section>
<section class="sec t0"><div class="w">${lab(sv.recognise)}<div class="pains">${it.pains.map((p, i) => `<article><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p></article>`).join('')}</div></div></section>
<section class="sec t0"><div class="w fq"><div>${lab(sv.receive)}${h2(esc(it.name))}</div><ol class="inside">${it.gets.map(g => `<li><div><b>${esc(g[0])}</b><span>${esc(g[1])}</span></div></li>`).join('')}</ol></div></section>
<section class="sec t0" id="formules"><div class="w">${lab(sv.packsLabel)}${h2(sv.packsTitle)}${plans(packs)}<p class="note">${esc(t.common.taxNote)}</p></div></section>
<section class="sec t0"><div class="w">${lab(sv.worksLabel)}<div class="cards two">${s.works.map(w => { const W = WORKS.find(x => x.slug === w); return card({ href: lp(`/realisations/${w}/`), img: W.img.replace('.webp', '-720.webp').replace('dylan-at-work-720', 'dylan-at-work'), alt: wk.items[w].alt, title: wk.items[w].name, text: wk.items[w].sector }); }).join('')}</div></div></section>
${methodBlock}
${faq({ label: t.common.faqLabel, title: esc(it.name), items: it.faq.concat(t.generalFaq.slice(0, 2)) })}
${endCta({ title: t.home.endTitle, text: t.home.endText, actions: btn(t.common.quote, lp(`/contact/?service=${s.key}`)), big: it.name.split(' ')[0] })}`,
    });
  });

  // ---------- Shop hub ----------
  const shopSection = (id, label, title, sub, list) => `<section class="sec t0" id="${id}" data-shelf="${id}"><div class="w"><div class="hz-head">${lab(label)}${sub ? `<p>${esc(sub)}</p>` : ''}</div><div class="cards">${list.map(prodCard).join('')}</div></div></section>`;
  P('/boutique/', {
    title: sh.title, description: sh.desc, nav: 'boutique', jsonld: [person, crumbLd([home, [sh.label, '/boutique/']]), { '@type': 'ItemList', itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + lp(`/boutique/${p.slug}/`).replace(/^\//, ''), name: p.name })) }],
    body: `${pageHead({ crumbs: [[t.common.home, lp('/')], [sh.label]], label: sh.label, title: esc(sh.title), sub: sh.sub, aside: `<div class="pick" style="margin-top:28px" id="shelves" data-up>${sh.filters.map((f, i) => `<button type="button" aria-pressed="${i === 0}" data-v="${['', 'formations', 'guides', 'automatisations'][i]}">${esc(f)}</button>`).join('')}</div>` })}
<section class="sec t0 lx-s"><div class="w"><a class="mc lx" href="${lp(`/boutique/${g0.slug}/`)}"><span class="vb-new">${esc(V.launch)}</span><div class="vb-v cvr lx-v" style="--g:${g0.glow}"><img src="${g0.previews[1]}" width="600" height="849" alt="" loading="lazy"><img src="${g0.cover}" width="600" height="849" alt="" loading="lazy"><img src="${g0.previews[0]}" width="600" height="849" alt="" loading="lazy"></div><div class="lx-x"><span class="vb-k">${esc(sh.guideKind)} · ${esc(fill(sh.pagesLabel, { n: g0.pages }))}</span><h2>${esc(G0.name)}</h2><p>${esc(G0.description)}</p><div class="vb-f">${money(g0.price, arFromEur(g0.price))}<span class="btn p">${esc(V.banner.cta)}${icon('ar')}</span></div></div></a></div></section>
${shopSection('formations', sh.formationsLabel, sh.formationsTitle, sh.formationsSub, products.filter(p => p.kind === 'formation'))}
${shopSection('guides', sh.guidesLabel, sh.guidesTitle, '', products.filter(p => p.kind === 'guide'))}
${shopSection('automatisations', sh.templatesLabel, sh.templatesTitle, sh.templatesSub, products.filter(p => p.kind === 'template'))}
<section class="sec t0"><div class="w">${lab(sh.howLabel)}${h2(sh.howTitle)}${locList(sh.how)}<p style="margin-top:28px">${lnk(t.common.pay, lp('/paiement/'))}</p></div></section>
${faq({ label: t.common.faqLabel, title: sh.label, items: sh.faq })}
${endCta({ title: t.home.endTitle, text: t.home.endText, actions: btn(t.nav.cta, lp('/contact/')), big: sh.label })}`,
  });

  // ---------- Product pages (Gumroad-style): left = what you get, right = sticky buy box ----------
  const related = slug => `<section class="sec t0"><div class="w">${lab(sh.related)}<div class="cards">${products.filter(p => p.slug !== slug).slice(0, 3).map(prodCard).join('')}</div></div></section>`;
  const seller = `<div class="seller"><img src="/assets/dylan-avatar.webp" alt="" width="64" height="64" loading="lazy"><div><b>${esc(sh.sellerTitle)}</b><p>${esc(sh.sellerText)}</p></div></div>`;
  const buyBox = ({ id, options, cta, lines, fine }) => `<aside class="buy" aria-label="${esc(sh.buyCta)}"><form action="${lp('/commande/')}" method="get" class="buyf">
  <div class="opt" role="radiogroup">${options.map((o, i) => `<label><input type="radio" name="item" value="${o.id}"${i === 0 ? ' checked' : ''} data-cta="${esc(o.cta)}"><div><b>${esc(o.name)}</b><span>${esc(o.text)}</span></div><em>${eur(o.eur)}<small>${ar(o.ar)}</small></em></label>`).join('')}</div>
  <div class="pp"><b data-price>${eur(options[0].eur)}<small>${ar(options[0].ar)}</small></b><span>${esc(options[0].note || '')}</span></div>
  <button class="btn p full" type="submit" data-buy>${esc(options[0].cta)}</button>
  <div class="buybar"><b>${eur(options[0].eur)}<small>${ar(options[0].ar)}</small></b><button class="btn p" type="submit">${esc(options[0].cta)}</button></div>
  ${ckList(lines)}<p class="fine">${rich(fine)}</p></form></aside>`;
  const prodLd = (name, desc, path, offers) => ({ '@type': 'Product', name, description: desc, image: `${SITE}assets/og-${path.split('/')[2]}.jpg`, url: SITE + lp(path).replace(/^\//, ''), brand: { '@id': SITE + '#dylan' }, offers: offers.map(o => ({ '@type': 'Offer', name: o.name, price: o.eur, priceCurrency: 'EUR', availability: 'https://schema.org/InStock' })) });
  const items = catalogItems();

  // Guides
  for (const g of GUIDES) {
    const G = sh.guides[g.slug], path = `/boutique/${g.slug}/`;
    const opt = [{ id: `guide:${g.slug}:0`, name: sh.guideKind, text: fill(sh.pagesLabel, { n: g.pages }), eur: g.price, ar: arFromEur(g.price), cta: sh.buyCta }];
    P(path, {
      title: G.name, description: G.description, nav: 'boutique', og: `og-${g.slug}.jpg`, jsonld: [crumbLd([home, [sh.label, '/boutique/'], [G.short, path]]), prodLd(G.name, G.description, path, opt)],
      body: `<section class="ph">${deco('a')}<div class="w prod"><div>${pageHead.crumbsOnly ?? ''}<ol class="crumbs" data-up><li><a href="${lp('/')}">${esc(t.common.home)}</a></li><li><a href="${lp('/boutique/#guides')}">${esc(sh.label)}</a></li><li aria-current="page">${esc(sh.guidesLabel)}</li></ol>
  ${cover({ kicker: `${sh.guideKind} · ${fill(sh.pagesLabel, { n: g.pages })}`, title: G.name, glow: g.glow, img: g.cover }).replace('class="cv"', 'class="cv card-cv" style="--cv:' + g.glow + ';border-radius:28px;aspect-ratio:4/3"')}
  <h1 data-split style="margin-top:44px;font-size:clamp(38px,4.6vw,68px)">${esc(G.name)}</h1><p class="sub" style="margin-top:22px">${esc(G.description)}</p>
  <div class="pv">${g.previews.map((src, k) => `<img src="${src}" width="800" height="1132" alt="${esc(G.name)}, page ${k + 2}" loading="lazy">`).join('')}</div><div class="prose" style="margin-top:48px"><h2>${esc(sh.resultLabel)}</h2><p>${esc(G.result)}</p><h2>${esc(sh.partsLabel)}</h2></div><ol class="inside">${G.parts.map(p => `<li><div><b>${esc(p[0])}</b><span>${esc(p[1])}</span></div></li>`).join('')}</ol>
  <div class="prose"><h2>${esc(t.common.who)}</h2><p>${esc(G.who)}</p></div>${seller}</div>
  ${buyBox({ options: opt, lines: [sh.delivery, fill(sh.pagesLabel, { n: g.pages }) + ' · PDF'], fine: `${t.common.payLine} ${t.common.refundLine}` })}</div></section>
${faq({ label: t.common.faqLabel, title: esc(G.short), items: G.faq.concat(sh.faq.slice(0, 2)), t0: true })}
${related(g.slug)}`,
    });
  }

  // Automation templates
  for (const x of TEMPLATES) {
    const c = cat.find(c => c.slug === x.slug), path = `/boutique/${x.slug}/`;
    const opt = [{ id: `template:${x.slug}:0`, name: sh.diy, text: sh.diyText, eur: x.price[0], ar: arFromEur(x.price[0]), cta: sh.buyCta, note: sh.delivery }, { id: `template:${x.slug}:1`, name: sh.turnkey, text: sh.turnkeyText, eur: x.price[1], ar: arFromEur(x.price[1]), cta: sh.orderCta, note: sh.turnkeyDelivery }];
    P(path, {
      title: c.name, description: `${c.problem} ${c.result}`, nav: 'boutique', og: `og-${x.slug}.jpg`, jsonld: [crumbLd([home, [sh.label, '/boutique/'], [c.short, path]]), prodLd(c.name, c.result, path, opt)],
      body: `<section class="ph">${deco('a')}<div class="w prod"><div><ol class="crumbs" data-up><li><a href="${lp('/')}">${esc(t.common.home)}</a></li><li><a href="${lp('/boutique/#automatisations')}">${esc(sh.label)}</a></li><li aria-current="page">${esc(sh.templatesLabel)}</li></ol>
  ${cover({ kicker: sh.templateKind, title: c.short, glow: x.glow, shot: x.shot }).replace('class="cv wf"', 'class="cv wf card-cv" style="--cv:' + x.glow + ';border-radius:28px;aspect-ratio:4/3"')}
  <h1 data-split style="margin-top:44px;font-size:clamp(38px,4.6vw,68px)">${esc(c.name)}</h1>
  <div class="loc" style="margin-top:40px"><div class="it"><div class="k" style="font-size:15px;font-family:var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ink-3)">${esc(sh.problemLabel)}</div><h3>${esc(c.problem)}</h3><p></p></div><div class="it"><div class="k" style="font-size:15px;font-family:var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--teal-d)">${esc(sh.resultLabel)}</div><h3>${esc(c.result)}</h3><p>${esc(c.detail)}</p></div></div>
  <div class="prose" style="margin-top:56px"><h2>${esc(sh.flowLabel)}</h2></div><ol class="inside">${c.flow.map(f => `<li><div><b>${esc(f)}</b></div></li>`).join('')}</ol>
  <div class="prose" style="margin-top:48px"><h2>${esc(sh.toolsLabel)}</h2></div><div class="tags" style="margin-top:16px">${c.tools.map(tl => `<span class="tag m">${esc(tl)}</span>`).join('')}</div>
  <div class="prose" style="margin-top:40px"><h2>${esc(t.common.who)}</h2><p>${esc(c.who)}</p><h3>${esc(sh.needsLabel)}</h3><p>${esc(c.needs)} ${esc(sh.hostingNote)}</p>${c.extras.length ? `<h3>${esc(sh.extrasLabel)}</h3><p>${esc(c.extras.join(' · '))}</p>` : ''}</div>${seller}</div>
  ${buyBox({ options: opt, lines: [sh.diyText, sh.delivery], fine: `${t.common.payLine} ${t.common.refundLine}` })}</div></section>
${faq({ label: t.common.faqLabel, title: esc(c.short), items: c.faq })}
${related(x.slug)}`,
    });
  }

  // Formations (shop products with three options)
  for (const f of FORMATIONS) {
    const F = fo.items[f.slug], path = `/boutique/${f.slug}/`;
    const opt = FORMATION_PACKS.map((a, i) => ({ id: `formation:${f.slug}:${i}`, name: fo.packs[i][0], text: `${fo.packs[i][1]} · ${fo.packs[i][2][1]}`, eur: eurFromAr(a), ar: a, cta: fo.packCta[i], note: t.common.perPerson }));
    P(path, {
      title: F.name, description: `${F.promise} ${t.common.from} ${ar(FORMATION_PACKS[0])} ${t.common.perPerson}.`, nav: 'boutique', og: `og-${f.slug}.jpg`,
      jsonld: [crumbLd([home, [sh.label, '/boutique/'], [F.name, path]]), { '@type': 'Course', name: F.name, description: F.promise, image: `${SITE}assets/og-${f.slug}.jpg`, provider: { '@id': SITE + '#dylan' }, inLanguage: l, offers: opt.map(o => ({ '@type': 'Offer', name: o.name, price: o.ar, priceCurrency: 'MGA', category: 'Paid' })) }],
      body: `<section class="ph">${deco('a')}<div class="w prod"><div><ol class="crumbs" data-up><li><a href="${lp('/')}">${esc(t.common.home)}</a></li><li><a href="${lp('/boutique/#formations')}">${esc(sh.label)}</a></li><li aria-current="page">${esc(sh.formationsLabel)}</li></ol>
  ${cover({ kicker: `${sh.formationKind} · ${fill(fo.hours, { n: f.hours })}`, title: F.name, glow: f.glow, img: `/assets/cover-${f.slug}.webp` }).replace('class="cv"', 'class="cv card-cv" style="--cv:' + f.glow + ';border-radius:28px;aspect-ratio:4/3"')}
  <h1 data-split style="margin-top:44px;font-size:clamp(38px,4.6vw,68px)">${esc(F.name)}</h1><p class="sub" style="margin-top:22px">${esc(F.promise)}</p>
  <div class="prose" style="margin-top:48px"><h2>${esc(fo.outcomesLabel)}</h2></div>${`<div class="plan" style="padding:20px 0 0">${ckList(F.outcomes)}</div>`}
  <div class="prose" style="margin-top:48px"><h2>${esc(fo.modulesLabel)}</h2></div><ol class="inside">${F.modules.map(m => `<li><div><b>${esc(m)}</b></div></li>`).join('')}</ol>
  ${locList([{ k: fill(fo.hours, { n: f.hours }), title: fo.resultLabel, text: F.result }, { k: 'PDF', title: fo.supportLabel, text: fo.support }, { k: '5–12', title: fo.formatLabel, text: `${fo.format}. ${fo.groupNote}` }])}
  <div class="prose" style="margin-top:48px"><h2>${esc(t.common.who)}</h2><p>${esc(F.who)}</p></div>${seller}</div>
  ${buyBox({ options: opt, lines: [fo.packs[0][2][2], fo.packs[1][2][2]], fine: `${fo.packs[0][2][0]}. ${t.common.payLine}` })}</div></section>
${faq({ label: t.common.faqLabel, title: esc(F.name), items: fo.faq })}
${related(f.slug)}`,
    });
  }

  // ---------- Works ----------
  P('/realisations/', {
    title: wk.title, description: wk.desc, nav: 'realisations', jsonld: [person, crumbLd([home, [wk.label, '/realisations/']])],
    body: `${pageHead({ crumbs: [[t.common.home, lp('/')], [wk.label]], label: wk.label, title: esc(wk.title), sub: wk.sub })}
<section class="sec t0"><div class="w">${WORKS.map(w => { const it = wk.items[w.slug]; return `<article class="wrow">${mockup({ img: w.img, mobile: w.mobile, url: w.url, alt: it.alt })}<div>${lab(it.sector)}<h3>${esc(it.name)}</h3><p>${esc(it.answer.split('. ')[0])}.</p><div class="tags">${w.tools.map(x => `<span class="tag m">${esc(x)}</span>`).join('')}</div><div class="cta">${btn(wk.read, lp(`/realisations/${w.slug}/`))}</div></div></article>`; }).join('')}</div></section>
${endCta({ title: t.home.endTitle, text: t.home.endText, actions: btn(t.common.quote, lp('/contact/')), big: wk.label })}`,
  });
  WORKS.forEach((w, i) => {
    const it = wk.items[w.slug], nx = WORKS[(i + 1) % WORKS.length], path = `/realisations/${w.slug}/`;
    const facts = [[wk.clientLabel, it.client], [wk.roleLabel, it.role], ...(it.period ? [[wk.periodLabel, it.period]] : []), [wk.toolsLabel, w.tools.join(', ')]];
    P(path, {
      title: `${it.name} · ${it.sector}`, description: `${it.need} ${it.answer}`.slice(0, 300), nav: 'realisations', og: w.og,
      jsonld: [crumbLd([home, [wk.label, '/realisations/'], [it.name, path]]), { '@type': 'CreativeWork', name: it.name, about: it.sector, creator: { '@id': SITE + '#dylan' }, ...(w.url ? { url: w.url } : {}) }],
      body: `${pageHead({ crumbs: [[t.common.home, lp('/')], [wk.label, lp('/realisations/')], [it.name]], label: it.sector, title: esc(it.name), sub: it.answer, actions: w.url ? `<a class="btn p" href="${w.url}" rel="noopener" target="_blank">${esc(wk.visit)}</a>` : '' })}
<section class="sec t0"><div class="w">${mockup({ img: w.img, mobile: w.mobile, url: w.url, alt: it.alt, lazy: false })}${it.demo ? `<p class="note">${esc(it.demo)}</p>` : ''}<div class="story"><div><h3>${esc(wk.needLabel)}</h3><p>${esc(it.need)}</p></div><div><h3>${esc(wk.answerLabel)}</h3><p>${esc(it.answer)}</p></div></div></div></section>
<section class="sec t0"><div class="w"><div class="hg" style="align-items:start"><div><div class="ctl-g" style="grid-template-columns:1fr;margin-top:0"><div>${facts.map(f => `<div class="row"><div class="tx"><span>${esc(f[0])}</span><b>${esc(f[1])}</b></div></div>`).join('')}</div></div>
 <p style="margin-top:32px">${lnk(`${wk.serviceLabel} : ${sv.items[it.service].name}`, lp(`/services/${it.service}/`))}</p></div>
 <div class="frame" style="max-width:360px;justify-self:end;border-radius:32px"><img loading="lazy" src="${w.mobile}" width="585" height="1266" alt="${esc(`${it.name}, ${wk.mobileAlt}`)}"></div></div></div></section>
${w.long ? `<section class="sec t0"><div class="w"><div class="frame" style="max-height:80vh;overflow:auto" data-lenis-prevent tabindex="0"><img loading="lazy" src="${w.long}" width="1200" height="2900" alt="${esc(it.alt)}"></div></div></section>` : ''}
${w.extra ? `<section class="sec t0"><div class="w"><div class="cards two">${w.extra.map(src => `<div class="frame"><img loading="lazy" src="${src}" width="2160" height="1350" alt="${esc(it.alt)}"></div>`).join('')}</div></div></section>` : ''}
<section class="sec t0"><div class="w"><div class="pilot"><div><span class="lab">${esc(wk.next)}</span><h3 style="margin-top:10px">${esc(wk.items[nx.slug].name)}</h3><p>${esc(wk.items[nx.slug].sector)}</p></div>${btn(wk.items[nx.slug].name, lp(`/realisations/${nx.slug}/`), 's')}</div></div></section>
${endCta({ title: t.home.endTitle, text: t.home.endText, actions: btn(t.common.quote, lp('/contact/')), big: it.name.split(' ')[0] })}`,
    });
  });

  // ---------- About ----------
  const A = t.about;
  const awardPh = [null, 'cyber.webp', 'hajaina.webp', 'slam.webp', null, null, 'facebook-0.webp', 'gameload.webp'];
  P('/a-propos/', {
    title: A.title, description: A.desc, nav: 'a-propos', jsonld: [person, crumbLd([home, [A.label, '/a-propos/']]), { '@type': 'ProfilePage', mainEntity: { '@id': SITE + '#dylan' } }],
    body: `${pageHead({ crumbs: [[t.common.home, lp('/')], [A.label]], label: A.label, title: esc(A.title), sub: A.sub })}
<section class="sec t0"><div class="w"><div class="hg" style="align-items:center"><div class="frame"><img src="/assets/soutenance-jury-carre.webp" width="1280" height="1280" alt="${esc(A.photoAlt)}"></div><div class="mf"><p data-scrub style="margin-top:0;font-size:clamp(24px,2.6vw,38px)">${esc(A.story)}</p></div></div>${locList(t.home.facts)}</div></section>
<section class="sec t0"><div class="w day" style="padding:0 var(--pad)"><div class="fq g2"><div>${lab(A.xpLabel)}${h2(A.xpTitle)}</div><div class="tl">${A.xp.map(x => `<div class="r"><span class="h">${esc(x[0])}</span><span class="x">${esc(x[1])}<small>${esc(x[2])}</small></span><span class="d">${esc(x[3])}</span></div>`).join('')}</div></div></div></section>
<section class="sec t0"><div class="w">${lab(A.awardsLabel)}${h2(A.awardsTitle, 'margin-top:18px;max-width:18ch')}<div class="aw">${A.awards.map((a, i) => { const ph = awardPh[i]; return `<article>${ph ? `<img src="/assets/${ph}" alt="${esc(a[0])}" loading="lazy" width="600" height="450">` : '<div class="ph0" aria-hidden="true"></div>'}<div class="t"><span class="tag">${esc(a[2])}</span><h3>${esc(a[0])}</h3><p>${esc(a[1])}</p></div></article>`; }).join('')}</div><p class="note">${esc(A.awardsNote)}</p></div></section>
<section class="sec t0"><div class="w">${lab(t.home.meLabel)}${carousel({ id: 'events', label: t.home.meLabel, items: events, prev: H.prev, next: H.next })}</div></section>
${endCta({ title: A.endTitle, text: A.endText, actions: btn(t.nav.cta, lp('/contact/')), big: 'Dylan' })}`,
  });

  // ---------- Contact (quote request) ----------
  const C = t.contact;
  P('/contact/', {
    title: C.title, description: C.desc, nav: 'contact', jsonld: [person, crumbLd([home, [C.label, '/contact/']]), { '@type': 'ContactPage' }], scripts: ['/forms.js'],
    body: `${pageHead({ crumbs: [[t.common.home, lp('/')], [C.label]], label: C.label, title: esc(C.title), sub: C.sub })}
<section class="sec t0"><div class="w co"><div>
<form class="form" id="quote" novalidate>
 <h2 style="font-size:clamp(28px,3vw,40px)">${esc(C.formTitle)}</h2>
 <div class="field"><span class="lb" id="svc-l">${esc(C.service)}</span><div class="pick" role="radiogroup" aria-labelledby="svc-l" id="svc">${C.services.map(([k, label], i) => `<button type="button" role="radio" aria-checked="${i === 0}" data-v="${k}">${esc(label)}</button>`).join('')}</div><input type="hidden" name="service" value="${C.services[0][0]}"></div>
 <p class="alert" id="packnote" hidden data-tpl="${esc(C.packChoice)}"></p><input type="hidden" name="estimate">
 <div class="field"><label for="q-brief">${esc(C.brief)}</label><textarea id="q-brief" name="brief" required minlength="10" maxlength="4000"></textarea><span class="hint">${esc(C.briefHint)}</span></div>
 <div class="f2"><div class="field"><label for="q-budget">${esc(C.budget)}</label><select id="q-budget" name="budget">${C.budgets.map(([v, label]) => `<option value="${v}">${esc(label)}</option>`).join('')}</select></div>
 <div class="field"><label for="q-time">${esc(C.timeline)}</label><input id="q-time" name="timeline" maxlength="120"><span class="hint">${esc(C.timelineHint)}</span></div></div>
 <div class="f2"><div class="field"><label for="q-name">${esc(C.name)}</label><input id="q-name" name="name" required maxlength="120" autocomplete="name"></div>
 <div class="field"><label for="q-org">${esc(C.org)}</label><input id="q-org" name="organisation" maxlength="160" autocomplete="organization"><span class="hint">${esc(C.orgHint)}</span></div></div>
 <div class="f2"><div class="field"><label for="q-email">${esc(C.email)}</label><input id="q-email" name="email" type="email" required maxlength="254" autocomplete="email"></div>
 <div class="field"><label for="q-phone">${esc(C.phone)}</label><input id="q-phone" name="phone" type="tel" maxlength="40" autocomplete="tel"><span class="hint">${esc(C.phoneHint)}</span></div></div>
 <input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">
 <p class="note" style="margin-top:0">${rich(C.privacy)}</p>
 <div><button class="btn p" type="submit">${esc(C.submit)}</button></div><p class="alert" id="q-msg" role="status" hidden></p>
</form>
<div id="q-done" hidden><div class="ref"><span class="status g"><i></i>${esc(t.js.sentTitle)}</span><b id="q-ref"></b></div><p class="sub" style="margin-top:24px">${esc(t.js.sentText)}</p></div>
</div>
<aside class="sumc"><h3>${esc(C.sideTitle)}</h3>
 <div class="row"><div class="tx"><span>${esc(C.emailLabel)}</span><b>${CONTACT.email}</b></div><button class="copy" type="button" data-copy="${CONTACT.email}" data-done="${esc(t.js.copied)}">${icon('cp')}${esc(C.copy)}</button></div>
 <div class="row"><div class="tx"><span>${esc(C.waLabel)}</span><b>${CONTACT.orangeIntl}</b></div><a class="copy" href="${wa('')}" rel="noopener" target="_blank">${icon('wa')}${esc(C.waText)}</a></div>
 <p class="fine" style="font-size:13.5px;color:var(--ink-3)">${esc(C.hours)}</p>
 <div><span class="lab">${esc(C.nextLabel)}</span><div class="tl" style="margin-top:12px">${C.next.map(n => `<div class="r" style="grid-template-columns:40px minmax(0,1fr);padding:14px 0"><span class="h">${n[0]}</span><span class="x" style="font-size:15.5px">${esc(n[1])}<small>${esc(n[2])}</small></span></div>`).join('')}</div></div>
</aside></div></section>`,
  });

  // ---------- Checkout: one page, three states, driven by checkout.js ----------
  const K = t.checkout;
  const catJson = items.map(i => {
    const name = i.kind === 'guide' ? sh.guides[i.slug].name : i.kind === 'template' ? cat.find(c => c.slug === i.slug).short : fo.items[i.slug].name;
    const option = i.kind === 'guide' ? sh.guideKind : i.kind === 'template' ? [sh.diy, sh.turnkey][i.option] : fo.packs[i.option][0];
    return { ...i, name, option, href: lp(`/boutique/${i.slug}/`), eurTxt: eur(i.eur), arTxt: ar(i.ar), digital: i.payNow };
  });
  P('/commande/', {
    title: K.title, description: K.desc, nav: 'boutique', noindex: true, scripts: ['/forms.js'],
    body: `<section class="ph" style="padding-bottom:40px">${deco('a')}<div class="w"><ol class="crumbs"><li><a href="${lp('/boutique/')}">${esc(sh.label)}</a></li><li aria-current="page">${esc(K.title)}</li></ol>
 <ol class="stepper" id="stepper">${K.steps.map((s, i) => `<li${i === 0 ? ' aria-current="step"' : ''}><b>${i + 1}</b>${esc(s)}</li>`).join('')}</ol><h1 id="co-h" style="font-size:clamp(36px,4.4vw,64px)">${esc(K.formTitle)}</h1></div></section>
<section class="sec t0"><div class="w">
<div id="co-empty" hidden><p class="sub">${esc(K.emptyText)}</p><div class="cta">${btn(sh.label, lp('/boutique/'))}</div><div id="co-resume" hidden class="pilot" style="margin-top:40px"><div><h3>${esc(K.resumeTitle)}</h3><p id="co-resume-t"></p></div><a class="btn s" id="co-resume-a" href="#">${esc(K.resume)}</a></div></div>
<div class="co" id="co-form-w" hidden><form class="form" id="co-form" novalidate>
 <div class="f2"><div class="field"><label for="c-name">${esc(K.name)}</label><input id="c-name" name="name" required maxlength="120" autocomplete="name"></div>
 <div class="field"><label for="c-email">${esc(K.email)}</label><input id="c-email" name="email" type="email" required maxlength="254" autocomplete="email"><span class="hint">${esc(K.emailHint)}</span></div></div>
 <div class="field"><label for="c-phone">${esc(K.phone)}</label><input id="c-phone" name="phone" type="tel" maxlength="40" autocomplete="tel" placeholder="+261"><span class="hint">${esc(K.phoneHint)}</span></div>
 <div class="field" id="c-pay"><span class="lb" id="m-l">${esc(K.method)}</span><div class="pick" role="radiogroup" aria-labelledby="m-l" id="methods">${Object.entries(K.methods).map(([k, v], i) => `<button type="button" role="radio" aria-checked="${i === 0}" data-v="${k}">${esc(v)}</button>`).join('')}</div></div>
 <input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">
 <label class="check"><input type="checkbox" name="terms" required><span>${rich(K.terms)}</span></label>
 <label class="check" id="c-waiver"><input type="checkbox" name="waiver" required><span>${esc(K.waiver)}</span></label>
 <div><button class="btn p" type="submit" id="c-submit"></button><p class="note" id="c-note"></p></div><p class="alert" id="c-msg" role="status" hidden></p>
</form>
<aside class="sumc"><h3>${esc(K.summary)}</h3><div id="c-sum"></div><a class="lnk" id="c-change" href="#">${esc(K.change)}${icon('ar')}</a></aside></div>
<div id="co-pay" hidden>
 <div class="ref"><div><span class="k">${esc(K.refLabel)}</span><br><b id="p-ref"></b></div><button class="copy" type="button" id="p-ref-c" data-done="${esc(t.js.copied)}">${icon('cp')}${esc(K.copy)}</button><span class="status" style="margin-left:auto"><i></i><span id="p-status"></span></span></div>
 <p class="sub" style="margin-top:20px" id="p-text"></p>
 <div class="ctl-g pay"><div><div class="col-h"><h3 id="p-mtitle"></h3><span id="p-amount-meta"></span></div><div id="p-rows"></div><p class="note" id="p-how"></p><p class="note">${esc(K.safety)}</p></div>
 <div><div class="col-h"><h3>${esc(K.proofTitle)}</h3><span>WhatsApp</span></div><p>${esc(K.proofText)}</p><div class="cta"><a class="btn a" id="p-wa" href="#" rel="noopener" target="_blank">${icon('wa')}${esc(K.proofCta)}</a><a class="btn s" id="p-mail" href="#">${esc(K.proofEmail)}</a></div>
 <div class="col-h" style="margin-top:40px"><h3>${esc(K.afterTitle)}</h3></div><ul class="log">${K.after.map((a, i) => `<li><span class="dotc">${i + 1}</span><span><b>${esc(a[0])}</b> · ${esc(a[1])}</span><time></time></li>`).join('')}</ul></div></div>
</div>
<div id="co-done" hidden><p class="sub" id="d-text"></p><div class="cta">${btn(K.doneShop, lp('/boutique/'))}${btn(t.common.pay, lp('/paiement/'), 's')}</div></div>
</div></section>
<script type="application/json" id="co-data">${JSON.stringify({ items: catJson, t: K, contact: CONTACT, payee: K.payee }).replace(/</g, '\\u003c')}</script>`,
  });

  // ---------- Payment ----------
  const Y = t.payment;
  const payRow = (title, text, num) => `<div class="row"><div class="tx"><b>${esc(title)}</b><span>${esc(text)}</span></div>${num ? `<button class="copy" type="button" data-copy="${num}" data-done="${esc(t.js.copied)}">${icon('cp')}${num}</button>` : ''}</div>`;
  P('/paiement/', {
    title: Y.title, description: Y.desc, nav: 'boutique', jsonld: [crumbLd([home, [Y.label, '/paiement/']])],
    body: `${pageHead({ crumbs: [[t.common.home, lp('/')], [Y.label]], label: Y.label, title: esc(Y.title), sub: Y.sub, actions: `<a class="btn p" href="${wa('')}" rel="noopener" target="_blank">${icon('wa')}${esc(t.checkout.proofCta)}</a>` })}
<section class="sec t0"><div class="w">${lab(Y.stepsLabel)}${h2(Y.stepsTitle)}${locList(Y.steps)}</div></section>
<section class="sec t0"><div class="w"><div class="ctl-g pay" style="margin-top:0"><div><div class="col-h"><h3>${esc(Y.mgTitle)}</h3><span>${esc(Y.mgMeta)}</span></div>${payRow(Y.rows.mvola, K.howMvola, CONTACT.mvola)}${payRow(Y.rows.orange, K.howOrange, CONTACT.orange)}<p class="note">${esc(Y.notAccepted)}</p></div>
<div><div class="col-h"><h3>${esc(Y.abroadTitle)}</h3><span>${esc(Y.abroadMeta)}</span></div>${payRow(Y.rows.taptap, Y.rows.taptapText, CONTACT.mvolaIntl)}${payRow(Y.rows.taptap, Y.rows.taptapText, CONTACT.orangeIntl)}${payRow(Y.rows.bank, Y.rows.bankText, '')}</div></div><p class="note">${esc(K.safety)} ${esc(K.nameLabel)} : ${esc(K.payee)}.</p></div></section>
${faq({ label: t.common.faqLabel, title: Y.label, items: Y.faq })}
${endCta({ title: sh.title, text: sh.sub, actions: btn(sh.label, lp('/boutique/')), big: 'MVola' })}`,
  });

  // ---------- Questions ----------
  const Q = t.questions;
  const groups = [t.generalFaq, sh.faq, Y.faq, fo.faq];
  P('/questions/', {
    title: Q.title, description: Q.desc, nav: '', jsonld: [crumbLd([home, [Q.label, '/questions/']]), { '@type': 'FAQPage', mainEntity: groups.flat().map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/\*\*|\[|\]\([^)]*\)/g, '') } })) }],
    body: `${pageHead({ crumbs: [[t.common.home, lp('/')], [Q.label]], label: Q.label, title: esc(Q.title), sub: Q.sub })}
${groups.map((g, i) => faq({ id: `q${i}`, label: Q.label, title: esc(Q.groups[i]), items: g })).join('')}
${endCta({ title: t.home.endTitle, text: t.home.endText, actions: btn(t.nav.cta, lp('/contact/')), big: '?' })}`,
  });

  // ---------- Legal ----------
  const legalPage = (path, L) => P(path, {
    title: L.title, description: L.desc, nav: '', jsonld: [crumbLd([home, [L.title, path]])],
    body: `${pageHead({ crumbs: [[t.common.home, lp('/')], [L.title]], title: esc(L.title), sub: t.legal.updated })}
<section class="sec t0"><div class="w"><div class="prose">${L.sections.map(([h, paras, id]) => `<h2${id ? ` id="${id}"` : ''}>${esc(h)}</h2>${paras.map(p => `<p>${rich(p)}</p>`).join('')}`).join('')}</div></div></section>`,
  });
  legalPage('/mentions-legales/', t.legal.mentions);
  legalPage('/cgv/', t.legal.cgv);
  legalPage('/confidentialite/', t.legal.privacy);
  legalPage('/accessibilite/', t.legal.accessibility);

  // ---------- 404 ----------
  const N = t.notFound;
  pages.push({ path: '/404.html', html: layout({ l, t, path: '/404.html', title: N.title, description: N.text, noindex: true, nav: '',
    body: `<section class="ph nf">${deco('a')}<div class="w"><div class="big" aria-hidden="true">404</div><h1 style="font-size:clamp(38px,5vw,72px);margin-top:12px">${esc(N.title)}</h1><p class="sub" style="margin-top:20px">${esc(N.text)}</p><div class="cta">${btn(N.home, lp('/'))}</div>
<p class="note" style="margin-top:40px">${esc(N.links)}</p><div class="tags" style="margin-top:12px">${t.nav.items.map(([, label, p]) => `<a class="tag" href="${lp(p)}">${esc(label)}</a>`).join('')}<a class="tag" href="${lp('/contact/')}">${esc(t.nav.cta)}</a></div></div></section>` }) });

  return pages;
}
