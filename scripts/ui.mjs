// Shared building blocks: prices, buttons, sections and the page shell.
import {readFileSync} from 'node:fs';
import {formatPrice} from './pricing.mjs';
import {T} from '../src/i18n.mjs';
import '../src/ui-strings.mjs';

export const pricing = JSON.parse(readFileSync(new URL('../pricing.json', import.meta.url), 'utf8'));
export const {rate} = pricing;
const ar = v => formatPrice(Math.round(v / 1000) * 1000, 'fr');
// Service prices are written in ariary; the euro is derived. Rendered again in the browser for the English format.
export const money = (k, i) => { const v = pricing.services[k].packs[i]; return `<span class="money"><strong data-price="${k}:${i}">${formatPrice(v, 'fr', 'EUR', rate)}</strong><small data-price="${k}:${i}" data-cur="MGA">${formatPrice(v, 'fr', 'MGA', rate)}</small></span>`; };
// Catalogue prices are written in euros; the ariary is derived from the rate.
export const eurMoney = v => `<span class="money"><strong data-eur="${v}">${v} €</strong><small data-eur="${v}" data-cur="MGA">${ar(v * rate)}</small></span>`;
export const eurText = v => `${v} €`;
export const eurAr = v => `${v} € (${ar(v * rate)})`;
export const arrow = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
export const btn = (href, label, kind = 'sun', extra = '') => `<a class="btn btn--${kind}" href="${href}"${extra}>${label}</a>`;
export const link = (href, label) => `<a class="more" href="${href}">${label}${arrow}</a>`;
export const faqList = list => `<div class="faq">${list.map(([q, a]) => `<details><summary>${q}<svg class="ico plus" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary><p>${a}</p></details>`).join('')}</div>`;
export const head = (title, lead, extra = '', crumbs = '') => `<header class="phead wrap">${crumbs}<h1>${title}</h1><p class="lede">${lead}</p>${extra}</header>`;
export const crumb = (...items) => `<p class="crumb">${items.map(([h, n]) => h ? `<a href="${h}">${n}</a>` : `<span>${n}</span>`).join('<span aria-hidden="true">/</span>')}</p>`;
export const secHead = (title, lead = '', right = '') => `<div class="sechead"><div><h2>${title}</h2>${lead ? `<p>${lead}</p>` : ''}</div>${right}</div>`;
export const wallet = list => `<dl class="wallets">${list.map(([n, v]) => `<div><dt>${n}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
export const dMark = '<svg class="dmark" viewBox="0 0 100 120" aria-hidden="true"><path fill-rule="evenodd" d="M0 0h44c36 0 56 24 56 60s-20 60-56 60H0zM30 28v64h12c19 0 28-12 28-32S61 28 42 28z"/></svg>';
export const cta = (title = T('Parlons de votre projet', 'Let’s talk about your project'), text = T('Le premier échange est gratuit, le devis aussi. Décrivez votre situation en deux minutes.', 'The first conversation is free, and so is the quote. Describe your situation in two minutes.')) => `<section class="sec sec--sun cta"><div class="wrap cta__in">${dMark}<h2>${title}</h2><p>${text}</p><div class="row">${btn('@/contact/', T('Demander un devis gratuit', 'Get a free quote'), 'ink')}${btn('mailto:contact@dylanrakotonarivo.com', 'contact@dylanrakotonarivo.com', 'line')}</div></div></section>`;

const sprite = `<svg class="defs" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><symbol id="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></symbol><symbol id="moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></symbol></defs></svg>`;
export const nav = [
 ['services', '@/services/', T('Services', 'Services')], ['automatisations', '@/automatisations/', T('Automatisations', 'Automations')], ['formations', '@/formations/', T('Formations', 'Training')], ['guides', '@/guides/', T('Guides', 'Guides')], ['realisations', '@/realisations/', T('Réalisations', 'Work')], ['a-propos', '@/a-propos/', T('À propos', 'About')]
];
const chat = () => `<aside class="chat" id="assistant" aria-label="${T('Messagerie', 'Messaging')}">
<div class="chat-teaser" hidden><button type="button" class="chat-teaser-open"><img src="@/assets/icon-192.png" width="28" height="28" alt=""><span>${T('Bonjour, une question sur un service ou un prix ?', 'Hello, a question about a service or a price?')}</span></button><button type="button" class="chat-teaser-close" aria-label="${T('Masquer ce message', 'Hide this message')}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
<button type="button" class="chat-launcher" aria-expanded="false" aria-controls="chat-panel"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg><span>${T('Une question ?', 'A question?')}</span><b class="chat-badge" hidden>1</b></button>
<div class="chat-panel" id="chat-panel" tabindex="-1" role="dialog" aria-label="${T('Messagerie', 'Messaging')}" hidden>
<div class="chat-header"><img src="@/assets/icon-192.png" width="28" height="28" alt=""><strong>${T('Assistant IA', 'AI assistant')}</strong><button type="button" class="chat-clear" aria-label="${T('Effacer la conversation', 'Clear the conversation')}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2-5M5 4v4h4"/></svg></button><button type="button" class="chat-close" aria-label="${T('Fermer l’assistant', 'Close the assistant')}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
<div class="chat-messages" role="log" aria-live="polite" aria-label="${T('Conversation avec l’assistant', 'Conversation with the assistant')}" tabindex="0"></div>
<div class="chat-suggestions"></div>
<form class="chat-form"><label class="sr-only" for="chat-question">${T('Votre message', 'Your message')}</label><textarea id="chat-question" name="question" rows="1" maxlength="1000" required autocomplete="off" placeholder="${T('Écrivez votre message', 'Write your message')}"></textarea><button type="submit" aria-label="${T('Envoyer', 'Send')}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>
<button type="button" class="chat-human">${T('Laisser un message à Dylan', 'Leave a message for Dylan')}</button>
<form class="chat-lead" hidden novalidate><h2>${T('Laisser un message', 'Leave a message')}</h2><p>${T('Je vous réponds par e-mail.', 'I reply by e-mail.')}</p><label>${T('Votre nom', 'Your name')}<input name="name" required maxlength="120" autocomplete="name"></label><label>${T('Votre e-mail', 'Your e-mail')}<input name="email" type="email" required maxlength="254" autocomplete="email"></label><label>${T('Sujet', 'Subject')}<select name="service"><option value="presence">${T('Site web', 'Website')}</option><option value="digital">${T('Application métier', 'Business app')}</option><option value="automation">${T('Automatisation et IA', 'Automation and AI')}</option><option value="training">${T('Formations', 'Training')}</option><option value="advisory">${T('Accompagnement', 'Advisory')}</option></select></label><label>${T('Votre message', 'Your message')}<textarea name="brief" required minlength="10" maxlength="4000" rows="3"></textarea></label><label class="honeypot" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><p class="chat-lead-error" role="alert" hidden></p><p class="chat-lead-note">${T('Ces informations servent uniquement à vous répondre. Elles restent privées.', 'This information is used only to reply to you. It stays private.')}</p><div class="chat-lead-actions"><button type="button" class="btn btn--line chat-lead-back">${T('Retour', 'Back')}</button><button type="submit" class="btn btn--sun">${T('Envoyer', 'Send')}</button></div></form>
</div></aside>`;
const footer = () => `<footer class="foot"><div class="wrap foot__grid"><div class="foot__brand"><a class="brand" href="@/"><img src="@/assets/icon-192.png" width="40" height="40" alt="" loading="lazy"><span>Dylan Rakotonarivo</span></a><p>${T('Ingénieur logiciel à Antananarivo. Sites, outils, automatisations et formations pour les entreprises et associations de Madagascar.', 'Software engineer in Antananarivo. Websites, tools, automations and training for businesses and associations in Madagascar.')}</p><a class="more" href="mailto:contact@dylanrakotonarivo.com">contact@dylanrakotonarivo.com</a></div>
<nav aria-label="${T('Services', 'Services')}"><h2>${T('Travailler ensemble', 'Work together')}</h2><a href="@/services/site-web/">${T('Site web', 'Website')}</a><a href="@/services/application-metier/">${T('Application métier', 'Business app')}</a><a href="@/services/automatisation-ia/">${T('Automatisation et IA', 'Automation and AI')}</a><a href="@/services/accompagnement/">${T('Accompagnement', 'Advisory')}</a><a href="@/contact/">${T('Demander un devis', 'Get a quote')}</a></nav>
<nav aria-label="${T('Produits', 'Products')}"><h2>${T('Prêt à l’emploi', 'Ready to use')}</h2><a href="@/automatisations/">${T('Automatisations n8n', 'n8n automations')}</a><a href="@/guides/">${T('Guides', 'Guides')}</a><a href="@/formations/">${T('Formations', 'Training')}</a><a href="@/commande/">${T('Commander', 'Order')}</a><a href="@/paiement/">${T('Payer une commande', 'Pay for an order')}</a></nav>
<nav aria-label="${T('Découvrir', 'Discover')}"><h2>${T('Découvrir', 'Discover')}</h2><a href="@/realisations/">${T('Réalisations', 'Work')}</a><a href="@/a-propos/">${T('À propos', 'About')}</a><a href="@/questions/">${T('Questions fréquentes', 'FAQ')}</a><a href="https://github.com/DylanMickael" target="_blank" rel="noopener noreferrer">GitHub</a><a href="https://mg.linkedin.com/in/dylan-rakotonarivo" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="https://www.facebook.com/dylan.mickael.58" target="_blank" rel="noopener noreferrer">Facebook</a></nav></div>
<p class="wrap foot__legal">© <span id="year">2026</span> Dylan Mickaël Rakotonarivo</p></footer>`;

export const shell = p => `<!doctype html>
<html lang="fr" data-root="{{root}}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${p.title}</title>
<meta name="description" content="${p.description}">
<meta name="theme-color" content="#F4F4F1">
<meta name="author" content="Dylan Mickaël Rakotonarivo">
<meta name="robots" content="${p.robots}">
<meta name="format-detection" content="telephone=no">
<meta property="og:type" content="${p.ogtype}">
<meta property="og:site_name" content="Dylan Rakotonarivo">
<meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.description}">
<meta property="og:image" content="${p.site}assets/${p.ogimage}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${p.ogalt}">
<meta property="og:url" content="${p.site}${p.path}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${p.title}">
<meta name="twitter:description" content="${p.description}">
<meta name="twitter:image" content="${p.site}assets/${p.ogimage}">
<meta name="twitter:image:alt" content="${p.ogalt}">
<link rel="canonical" href="${p.site}${p.path}">
<link rel="icon" href="@/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="@/assets/icon-180.png">
<link rel="manifest" href="@/site.webmanifest">
<link rel="preload" href="@/assets/hanken-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="@/site.css">
<script type="application/ld+json">${p.jsonld}</script>
<script>try{document.documentElement.dataset.theme=localStorage.getItem("portfolio-theme")||"light"}catch{document.documentElement.dataset.theme="light"}document.documentElement.classList.add("js")</script>
<script src="@/public-config.js" defer></script>
<script src="@/translations.js" defer></script>
<script src="@/pricing.js" defer></script>
<script src="@/app.js" defer></script>
<script src="@/chat.js" defer></script>
</head>
<body class="${p.bodyclass}">
${sprite}
<a class="skip" href="#contenu">${T('Aller au contenu', 'Skip to content')}</a>
<header class="top"><div class="wrap top__in"><a class="brand" href="@/"><img src="@/assets/icon-192.png" width="40" height="40" alt=""><span>Dylan Rakotonarivo</span></a>
<nav id="site-nav" class="top__nav" aria-label="${T('Navigation principale', 'Main navigation')}">${nav.map(([k, h, n]) => `<a data-nav="${k}" href="${h}">${n}</a>`).join('')}<a class="btn btn--sun top__quote" href="@/contact/">${T('Devis gratuit', 'Free quote')}</a></nav>
<div class="top__tools"><button class="tool language-toggle" type="button" aria-label="Switch to English">EN</button><button class="tool theme-toggle" type="button" aria-pressed="false" aria-label="${T('Passer en mode sombre', 'Switch to dark mode')}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#moon"/></svg></button><button class="tool menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="${T('Ouvrir le menu', 'Open the menu')}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h18M3 16h18"/></svg></button></div></div></header>
${chat()}
<main id="contenu">
${p.body}
</main>
${footer()}
</body>
</html>
`;
