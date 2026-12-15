// Page shell: head (SEO, hreflang, JSON-LD), glass header, night footer, assistant.
import { esc, icon, SPRITE } from './ui.mjs';
import { SITE, LOCALES } from './content/data.mjs';

export const prefix = l => (l === 'fr' ? '' : `/${l}`);
export const url = (l, path = '/') => `${prefix(l)}${path}`;

const ogLocale = { fr: 'fr_FR', en: 'en_US', mg: 'mg_MG' };

// Parts of every page, for the Next.js app: metadata for the head, and the body markup. Keyed by locale and path.
export const PARTS = new Map();

export function layout({ l, t, path, title, description, body, nav, jsonld = [], noindex = false, scripts = [], og = 'og.jpg', bodyClass = '', minimal = false }) {
  const ov = t.seo?.[path];
  const clean = x => String(x).replace(/\.$/, '');
  const full = ov ? ov[0] : (title === t.meta.siteName || `${clean(title)} · ${t.meta.siteName}`.length > 62) ? clean(title) : `${clean(title)} · ${t.meta.siteName}`;
  // Descriptions: the override, else the page text cut at a word near 158 characters.
  description = ov ? ov[1] : description.length <= 160 ? description : description.slice(0, 158).replace(/[\s,;:–—-]+\S*$/, '') + '…';
  const canon = SITE + url(l, path).replace(/^\//, '');
  const alts = LOCALES.map(x => `<link rel="alternate" hreflang="${x}" href="${SITE}${url(x, path).replace(/^\//, '')}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${SITE}${path.replace(/^\//, '')}">`;
  const navItems = t.nav.items.map(([k, label, p]) => `<a href="${url(l, p)}"${nav === k ? ' aria-current="page"' : ''}>${esc(label)}</a>`).join('');
  const langMenu = `<div class="lang"><button type="button" aria-expanded="false" aria-label="${esc(t.nav.language)}">${icon('gl')}<span>${l.toUpperCase()}</span></button><ul>${LOCALES.map(x => `<li><a href="${url(x, path)}" hreflang="${x}" lang="${x}"${x === l ? ' aria-current="true"' : ''}>${esc(t.langNames[x])}<small>${x.toUpperCase()}</small></a></li>`).join('')}</ul></div>`;
  const graph = jsonld.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': jsonld }).replace(/</g, '\\u003c')}</script>` : '';
  const foot = t.footer;
  const doc = `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
<meta name="theme-color" content="#f8f7f5" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#13100e" media="(prefers-color-scheme: dark)">
<link rel="canonical" href="${canon}">
${noindex ? '' : alts}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(t.meta.siteName)}">
<meta property="og:locale" content="${ogLocale[l]}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canon}">
<meta property="og:image" content="${SITE}assets/${og}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/icon-180.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/bricolage.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/geist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
<script>(function(){var d=document.documentElement;try{var t=localStorage.getItem('dr-theme');if(t)d.dataset.theme=t;if(!localStorage.getItem('dr-ban'))d.classList.add('has-ban')}catch(e){d.classList.add('has-ban')}})()</script>
${graph}
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
${SPRITE}
<a class="skip" href="#main">${esc(t.nav.skip)}</a>
<header class="hd" id="hd">${minimal || path.includes('nom-de-domaine-gratuit') ? '' : `<div class="ban" id="ban"><span class="ban-t">${esc(t.v5.banner.tag)}</span><span class="ban-x">${esc(t.v5.banner.text)}</span><a href="${url(l, '/boutique/nom-de-domaine-gratuit/')}">${esc(t.v5.banner.cta)}${icon('ar')}</a><button type="button" id="banx" aria-label="${esc(t.v5.close)}">${icon('x')}</button></div>`}<div class="w nav">
 <a class="logo" href="${url(l, '/')}" aria-label="${esc(t.nav.homeLabel)}"><img src="/brand/mark.svg" alt="" width="32" height="32"><b>${esc(t.meta.brand)}</b></a>
 ${minimal ? '' : `<nav aria-label="${esc(t.nav.label)}">${navItems}</nav>`}
 <div class="nend">
  ${langMenu}
  <button class="ico" id="th" type="button" aria-label="${esc(t.nav.theme)}"><svg class="su"><use href="#su"/></svg><svg class="mo"><use href="#mo"/></svg></button>
  ${minimal ? '' : `<a class="btn p hide-m" href="${url(l, '/contact/')}">${esc(t.nav.cta)}</a>
  <button class="ico mb" id="mb" type="button" aria-expanded="false" aria-controls="mnav" aria-label="${esc(t.nav.menu)}">${icon('mn')}</button>`}
 </div>
</div></header>
${minimal ? '' : `<nav class="mnav" id="mnav" aria-label="${esc(t.nav.label)}">${t.nav.items.map(([k, label, p]) => `<a href="${url(l, p)}"${nav === k ? ' aria-current="page"' : ''}>${esc(label)}${icon('ar')}</a>`).join('')}<a class="btn p" href="${url(l, '/contact/')}">${esc(t.nav.cta)}</a></nav>`}
<main id="main">
${body}
</main>
<footer class="ft-w"><div class="w">
 <div class="ft-g">
  <div><a class="logo" href="${url(l, '/')}"><img src="/brand/mark.svg" alt="" width="28" height="28"><b>${esc(t.meta.brand)}</b></a><p>${esc(foot.tagline)}</p></div>
  ${foot.cols.map(c => `<div><h4>${esc(c.title)}</h4><ul>${c.links.map(([label, p]) => `<li><a href="${/^(https?:|mailto:)/.test(p) ? p : url(l, p)}"${/^https?:/.test(p) ? ' rel="noopener" target="_blank"' : ''}>${esc(label)}</a></li>`).join('')}</ul></div>`).join('')}
 </div>
 <div class="ft"><span>© ${new Date().getFullYear()} ${esc(foot.rights)}</span><nav aria-label="${esc(foot.legalLabel)}">${foot.legal.map(([label, p]) => `<a href="${url(l, p)}">${esc(label)}</a>`).join('')}</nav></div>
</div></footer>
${minimal ? '' : `<button class="ask ask1" id="ask" type="button" aria-expanded="false" aria-controls="chat" aria-label="${esc(t.chat.launcher)}"><svg class="ask-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v10a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17h0A1.5 1.5 0 0 1 4 15.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 9h8M8 12.5h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span class="ask-t1">${esc(t.chat.launcher)}</span></button>
<section class="chat" id="chat" role="dialog" aria-label="${esc(t.chat.title)}" inert>
 <canvas class="chat-dots" aria-hidden="true"></canvas>
 <div class="chat-h"><span class="ch-av4" aria-hidden="true"><svg class="cb" viewBox="10 10 80 80" aria-hidden="true"><g class="cb-b"><path class="cb-l cb-1" d="M30.79 85.11V46.56c0-5.46 6.04-11.21 10.11-11.21h18.21c4.62 0 10.19 4.76 10.19 11.44"/><path class="cb-l cb-2" d="M13.46 65.04h44.57c5.45 0 11.21-6.04 11.21-10.11v-9.32c0-4.62-4.22-10.19-10.9-10.19"/></g><circle class="cb-c" cx="42.5" cy="50.7" r="1.9"/><circle class="cb-c" cx="49.9" cy="50.7" r="1.9"/><circle class="cb-c" cx="57.3" cy="50.7" r="1.9"/></svg></span><div><b>${esc(t.chat.title)}</b><small>${esc(t.chat.sub)}</small></div><button class="ico" type="button" id="chatx" aria-label="${esc(t.chat.close)}">${icon('x')}</button></div>
 <div class="chat-b" id="chatb" aria-live="polite"><div class="a">${esc(t.chat.hello)}</div><div class="chat-s">${t.chat.suggestions.map(s => `<button type="button">${esc(s)}</button>`).join('')}</div></div>
 <form class="chat-f" id="chatf"><input name="q" autocomplete="off" maxlength="500" placeholder="${esc(t.chat.placeholder)}" aria-label="${esc(t.chat.placeholder)}"><button type="submit" aria-label="${esc(t.chat.send)}">${icon('sd')}</button></form>
</section>`}
<script>window.DR={lang:${JSON.stringify(l)},api:${JSON.stringify('https://ubocmvvgozuzmigwjoga.supabase.co/functions/v1/portfolio-api')},t:${JSON.stringify(t.js).replace(/</g, '\\u003c')}}</script>
<script src="/vendor/gsap.min.js" defer></script>
<script src="/vendor/ScrollTrigger.min.js" defer></script>
<script src="/vendor/SplitText.min.js" defer></script>
<script src="/vendor/lenis.min.js" defer></script>
<script src="/app.js" defer></script>
${minimal ? '' : '<script src="/chat.js" defer></script>'}
${scripts.map(s => `<script src="${s}" defer></script>`).join('\n')}
</body>
</html>
`;
  PARTS.set(l + path, {
    lang: l, title: full, description, noindex, canonical: canon, og, siteName: t.meta.siteName, ogLocale: ogLocale[l],
    alternates: noindex ? null : Object.fromEntries([...LOCALES.map(x => [x, SITE + url(x, path).replace(/^\//, '')]), ['x-default', SITE + path.replace(/^\//, '')]]),
    jsonld: jsonld.length ? JSON.stringify({ '@context': 'https://schema.org', '@graph': jsonld }).replace(/</g, '\\u003c') : '',
    bodyClass, body: doc.slice(doc.indexOf('>', doc.indexOf('<body')) + 1, doc.lastIndexOf('</body>')),
  });
  return doc;
}
