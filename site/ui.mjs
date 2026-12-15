// Component library: one function per Lemuria landing component. Every page is assembled from these.
export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Inline rich text: **bold** and [label](href) only; everything else escaped.
let LOC = 'fr';
export const setLoc = l => { LOC = l; };
export const lp = h => (h.startsWith('/') && LOC !== 'fr' ? `/${LOC}${h}` : h);
export const rich = (s = '') => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[(.+?)\]\((.+?)\)/g, (_, l, h) => `<a href="${lp(h)}">${l}</a>`).replace(/&lt;span class=&quot;ok&quot;&gt;(.+?)&lt;\/span&gt;/g, '<span class="ok">$1</span>');
const nb = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
export const ar = n => `${nb(n)}\u00a0Ar`;
export const eur = n => (LOC === 'en' ? `€${n}` : `${n}\u00a0€`);
// Price block used everywhere: euros first, ariary underneath in small type.
export const money = (e, a, pre = '') => `<span class="mo">${pre ? `<i>${esc(pre)}</i>` : ''}<b>${eur(e)}</b><small>${ar(a)}</small></span>`;
export const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;

export const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
 <symbol id="ck" viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
 <symbol id="ar" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
 <symbol id="pl" viewBox="0 0 16 16"><path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>
 <symbol id="cp" viewBox="0 0 16 16"><rect x="5.5" y="5.5" width="8" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10.5 3.5V3a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h.5" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
 <symbol id="gl" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z" fill="none" stroke="currentColor" stroke-width="1.6"/></symbol>
 <symbol id="mn" viewBox="0 0 24 24"><path d="M4 8h16M4 16h16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
 <symbol id="x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
 <symbol id="wa" viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8.5c0 3.5 2.6 6.5 6.3 6.5l.9-1.6-2-1-1 .9c-1-.5-2-1.5-2.4-2.5l.9-1-.9-2L9.9 7.6c-.6.2-.9.5-.9.9z" fill="currentColor"/></symbol>
 <symbol id="sd" viewBox="0 0 16 16"><path d="M2.5 8l11-5-4 11-2-4.5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></symbol>
 <symbol id="bot" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="11" rx="4"/><path d="M12 4.5V8M9.5 13v1M14.5 13v1M2.5 12.5v2M21.5 12.5v2"/><circle cx="12" cy="4" r="1" fill="currentColor"/></g></symbol>
 <symbol id="su" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></g></symbol>
 <symbol id="mo" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></symbol>
</svg>`;

export const lab = t => `<span class="lab">${esc(t)}</span>`;
export const btn = (label, href, kind = 'p', extra = '') => `<a class="btn ${kind}" href="${href}"${extra}>${esc(label)}${kind === 's' ? icon('ar') : ''}</a>`;
export const lnk = (label, href) => `<a class="lnk" href="${href}">${esc(label)}${icon('ar')}</a>`;
export const deco = (glows = 'ab') => `${[...glows].map(g => `<div class="glow ${g}"></div>`).join('')}<div class="dots"></div>`;
export const h2 = (t, style = 'margin-top:18px') => `<h2 data-split style="${style}">${t}</h2>`;
export const ckList = items => `<ul>${items.map(x => `<li>${icon('ck')}<span>${rich(x)}</span></li>`).join('')}</ul>`;
export const crumbs = (items) => `<ol class="crumbs" data-up>${items.map(([l, h]) => h ? `<li><a href="${h}">${esc(l)}</a></li>` : `<li aria-current="page">${esc(l)}</li>`).join('')}</ol>`;

// Page header (inner pages): crumbs, eyebrow label, title, sub, actions.
export const pageHead = ({ crumbs: c = [], label, title, sub, actions = '', aside = '' }) => `<section class="ph">${deco('a')}<div class="w"><div class="hg"><div>${c.length ? crumbs(c) : ''}${label ? `<div data-up>${lab(label)}</div>` : ''}<h1 data-split style="margin-top:22px">${title}</h1></div><div>${sub ? `<p class="sub" data-up>${rich(sub)}</p>` : ''}${actions ? `<div class="cta" data-up>${actions}</div>` : ''}${aside}</div></div></div></section>`;

export const marquee = words => `<div class="mq" aria-hidden="true"><div class="mq-t" id="mq">${[0, 1].map(() => words.map(w => `<span>${esc(w)}</span>`).join('')).join('')}</div></div>`;

export const manifesto = (label, text) => `<section class="sec mf"><div class="w">${lab(label)}<p data-scrub>${esc(text)}</p></div></section>`;

// Sticky split: steps on the left, a night pane on the right whose avatar and chat follow the active step.
export const stickySplit = ({ id, label, title, sub, steps }) => `<section class="sec t0" id="${id}"><div class="w mk">
 <div><div class="mk-head">${lab(label)}${h2(title)}${sub ? `<p>${esc(sub)}</p>` : ''}</div>
 ${steps.map((s, i) => `<div class="step" data-i="${i}" data-bg="${s.bg}" data-glow="${s.glow}" data-q="${esc(s.q)}" data-a="${esc(s.a)}"><span class="n">0${i + 1}</span><h3>${esc(s.title)}</h3><p class="r">${esc(s.role)}</p><ul>${s.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${s.href ? lnk(s.more, s.href) : ''}</div>`).join('')}</div>
 <div class="mk-vis" aria-hidden="true"><div class="mk-pane"><div class="dots"></div><div class="glow"></div><div class="mk-av" id="mkav">${steps.map(s => `<img src="${s.img}" alt="" loading="lazy">`).join('')}</div><div class="mk-chat" id="mkchat"></div></div></div>
</div></section>`;

// Horizontal pinned gallery.
export const hzGallery = ({ id, label, title, sub, items, all }) => `<section class="hz" id="${id}"><div class="hz-in">
 <div class="w hz-head"><div>${lab(label)}${h2(title)}</div><div><p>${esc(sub)}</p>${all ? `<p style="margin-top:14px">${all}</p>` : ''}</div></div>
 <div class="hz-track" id="hzt">${items.map((it, i) => `<a class="hz-item" href="${it.href}"><div class="frame scr"><img loading="lazy" src="${it.img}" width="1440" height="900" alt="${esc(it.alt)}"></div><div class="hz-cap"><b>${String(i + 1).padStart(2, '0')}</b><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></div></a>`).join('')}</div>
</div></section>`;

// Segmented before/after view; both states rendered, JS toggles.
export const dayView = ({ id, label, title, sub, tabs, states, note }) => `<section class="sec day" id="${id}"><div class="w">
 <div>${lab(label)}${h2(title)}<p style="margin-top:20px;max-width:28em">${esc(sub)}</p>
  <div class="seg" role="tablist" id="seg"><span class="th" id="segth"></span>${tabs.map((t, i) => `<button role="tab" type="button" aria-selected="${i === 0}" data-v="${i}">${esc(t)}</button>`).join('')}</div>
  ${states.map((s, i) => `<div class="tot" data-day="${i}"${i ? ' hidden' : ''}>${esc(s.total)}<small>${esc(s.totalNote)}</small></div>`).join('')}</div>
 <div>${states.map((s, i) => `<div class="tl" data-day="${i}"${i ? ' hidden' : ''}>${s.rows.map(r => `<div class="r"><span class="h">${esc(r[0])}</span><span class="x">${esc(r[1])}<small>${esc(r[2])}</small></span><span class="d ${i ? 'g' : 'b'}">${esc(r[3])}</span></div>`).join('')}</div>`).join('')}<p class="sum">${esc(note)}</p></div>
</div></section>`;

// Editorial list: big key, title, text.
export const locList = items => `<div class="loc">${items.map(it => `<${it.href ? `a href="${it.href}"` : 'div'} class="it"><div class="k">${esc(it.k)}${it.small ? `<small>${esc(it.small)}</small>` : ''}${it.ar ? `<small class="ka">${esc(it.ar)}</small>` : ''}</div><h3>${esc(it.title)}</h3><p>${rich(it.text)}</p></${it.href ? 'a' : 'div'}>`).join('')}</div>`;

// Pricing plans.
export const plans = (list, cls = '') => `<div class="pr ${cls}">${list.map(p => `<article class="plan${p.rec ? ' rec' : ''}">${p.rec ? `<span class="tg">${esc(p.rec)}</span>` : ''}<h3>${esc(p.name)}</h3>${p.who ? `<p class="who2">${esc(p.who)}</p>` : ''}
 <div class="pp">${p.priceLabel ? `<span>${esc(p.priceLabel)}</span>` : ''}<b${p.count ? ` data-count="${p.count}"` : ''}>${esc(p.price)}<small>${esc(p.unit)}</small></b>${p.alt ? `<div class="mo">${rich(p.alt)}</div>` : ''}</div>
 ${p.desc ? `<p class="d">${rich(p.desc)}</p>` : ''}${ckList(p.items)}
 <a class="btn ${p.rec ? 'p' : 's'}" href="${p.href}">${esc(p.cta)}</a></article>`).join('')}</div>`;

export const pilot = ({ title, text, cta, href }) => `<div class="pilot"><div><h3>${esc(title)}</h3><p>${rich(text)}</p></div><a class="btn p" href="${href}">${esc(cta)}</a></div>`;

export const faq = ({ id = 'faq', label, title, sub, items, t0 = true }) => `<section class="sec${t0 ? ' t0' : ''}" id="${id}"><div class="w fq">
 <div>${lab(label)}${h2(title)}${sub ? `<p>${rich(sub)}</p>` : ''}</div>
 <div class="faqs">${items.map((q, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q[0])}<i>${icon('pl')}</i></summary><div class="ans"><p>${rich(q[1])}</p></div></details>`).join('')}</div>
</div></section>`;

export const endCta = ({ title, text, actions, big }) => `<section class="end"><div class="dots"></div><div class="glow"></div>
 <div class="w"><div><h2 data-split>${title}</h2><p>${esc(text)}</p></div><div class="cta" style="margin:0">${actions}</div></div>
 <div class="big" aria-hidden="true" id="big" style="--n:${[...String(big)].length}">${esc(big)}</div>
</section>`;

// Control block: rows with a pick on the left, a log on the right.
export const control = ({ left, right }) => `<div class="ctl-g"><div><div class="col-h"><h3>${esc(left.title)}</h3><span>${esc(left.meta)}</span></div>${left.rows.map(r => `<div class="row"><div class="tx"><b>${esc(r.title)}</b><span>${esc(r.text)}</span></div>${r.pick ? `<div class="pick">${r.pick.map((p, i) => `<button type="button" aria-pressed="${i === (r.on || 0)}">${esc(p)}</button>`).join('')}</div>` : r.extra || ''}</div>`).join('')}</div>
 <div><div class="col-h"><h3>${esc(right.title)}</h3><span>${esc(right.meta)}</span></div><ul class="log">${right.items.map(it => `<li>${it.img ? `<img src="${it.img}" alt="" loading="lazy">` : `<span class="dotc">${esc(it.n)}</span>`}<span>${rich(it.text)}</span><time>${esc(it.time)}</time></li>`).join('')}</ul></div></div>`;

// Product / workshop cover in the night-pane style (no fake mockups).
export const cover = ({ kicker, title, glow = '#ffb48c', img, shot }) => shot ? `<div class="cv wf" style="--cv:${glow}"><div class="dots"></div><div class="glow"></div><span>${esc(kicker)}</span><img class="scr" src="${shot}" width="1200" height="750" alt="" loading="lazy"></div>` : img ? `<div class="cv pdf" style="--cv:${glow}"><div class="dots"></div><div class="glow"></div><span>${esc(kicker)}</span><img class="sheet" src="${img}" width="600" height="849" alt="" loading="lazy"></div>` : `<div class="cv" style="--cv:${glow}"><div class="dots"></div><div class="glow"></div><span>${esc(kicker)}</span><b>${esc(title)}</b></div>`;

export const card = ({ href, img, alt = '', cv, title, text, price, tags = [] }) => `<a class="card" href="${href}">${img ? `<div class="frame"><img loading="lazy" src="${img}" width="1440" height="900" alt="${esc(alt)}"></div>` : cover(cv)}<div class="meta"><h3>${esc(title)}</h3>${price ? `<span class="px">${price}</span>` : ''}</div>${text ? `<p>${esc(text)}</p>` : ''}${tags.length ? `<div class="tags">${tags.map(t => `<span class="tag${t[1] ? ' ' + t[1] : ''}">${esc(t[0])}</span>`).join('')}</div>` : ''}</a>`;

// ---- v4 components ----
// Browser + phone mockup (CSS frames, real screenshots only).
// Realistic devices in plain CSS: a laptop (bezel, notch, aluminium base) and a phone (frame, island, buttons, status bar).
export const devices = ({ img, mobile, alt = '', lazy = true }) => `<div class="dev"><div class="dev-l"><div class="dev-lid"><span class="dev-cam"></span><img src="${img}" width="1440" height="900" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ''}></div><div class="dev-base"><i></i></div></div>${mobile ? `<div class="dev-p"><div class="dev-ps"><span class="dev-sb"><b>9:41</b><svg viewBox="0 0 48 12"><path d="M1 9h2v2H1zM5 7h2v4H5zM9 5h2v6H9zM13 3h2v8h-2z" fill="currentColor"/><path d="M22.5 4.2a6.6 6.6 0 0 1 8.8 0M24.3 6.4a4 4 0 0 1 5.2 0M26 8.6a1.4 1.4 0 0 1 1.8 0" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><rect x="35.5" y="2.5" width="10" height="7" rx="2" fill="none" stroke="currentColor"/><rect x="37" y="4" width="7" height="4" rx="1" fill="currentColor"/></svg></span><span class="dev-di"></span><img src="${mobile}" width="585" height="1266" alt=""${lazy ? ' loading="lazy"' : ''}></div></div>` : ''}</div>`;
export const mockup = ({ img, mobile, url = '', alt = '', lazy = true }) => `<div class="mock"><div class="mock-b"><div class="mock-bar"><i></i><i></i><i></i>${url ? `<span>${esc(url.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</span>` : ''}</div><img src="${img}" width="1440" height="900" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ''}></div>${mobile ? `<div class="mock-p"><img src="${mobile}" width="585" height="1266" alt=""${lazy ? ' loading="lazy"' : ''}></div>` : ''}</div>`;
// Native scroll-snap carousel with prev/next buttons.
export const carousel = ({ id, label, items, prev, next }) => `<div class="car" id="${id}" role="region" aria-roledescription="carousel" aria-label="${esc(label)}"><div class="car-t" tabindex="0">${items.map(it => `<figure class="car-i"><img src="${it.img}" width="${it.w}" height="${it.h}" alt="${esc(it.cap)}" loading="lazy"><figcaption>${esc(it.cap)}</figcaption></figure>`).join('')}</div><div class="car-n"><button type="button" class="btn s ic" data-car="-1" aria-label="${esc(prev)}">${icon('ar')}</button><button type="button" class="btn s ic" data-car="1" aria-label="${esc(next)}">${icon('ar')}</button></div></div>`;
// Vertical numbered steps with a result tag.
export const steps4 = (list, attrs = '') => `<ol class="st4"${attrs}>${list.map((s, i) => `<li><span class="n">${String(i + 1).padStart(2, '0')}</span><div><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p>${s[2] ? `<span class="tag m">${esc(s[2])}</span>` : ''}</div></li>`).join('')}</ol>`;
// Two-door final call: project (night) / shop (surface).
export const twoDoors = ({ a, b, big }) => `<section class="end end2"><div class="dots"></div><div class="glow"></div><div class="w"><div class="doors"><div class="door n"><h2 data-split>${esc(a.title)}</h2><p>${esc(a.text)}</p><div class="cta">${a.action}</div></div><div class="door s"><h2>${esc(b.title)}</h2><p>${esc(b.text)}</p><div class="cta">${b.action}</div></div></div></div>${big ? `<div class="big" aria-hidden="true" id="big" style="--n:${[...String(big)].length}">${esc(big)}</div>` : ''}</section>`;
