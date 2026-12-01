// Messenger-style assistant: one conversation kept while the visitor moves between pages.
(() => {
  const $ = s => document.querySelector(s), t = s => window.t(s), root = document.documentElement.dataset.root || '';
  const chat = $('.chat'), panel = $('.chat-panel'), launcher = $('.chat-launcher'), log = $('.chat-messages'), form = $('.chat-form'), input = $('#chat-question'), tips = $('.chat-suggestions'), lead = $('.chat-lead'), human = $('.chat-human'), teaser = $('.chat-teaser'), badge = $('.chat-badge');
  const store = {get(k, d) { try { return JSON.parse(sessionStorage.getItem('chat-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { sessionStorage.setItem('chat-' + k, JSON.stringify(v)); } catch {} }};
  let items = store.get('items', []), busy = false, requestId = crypto.randomUUID(), sentLead = '', round = 0;
  const opening = [['Le prix d’un site', 'Combien coûte un site web ?'], ['Les formations', 'Quelles formations propose Dylan ?'], ['Qui est Dylan ?', 'Qui est Dylan ?'], ['Comment ça se passe ?', 'Comment se passe un projet avec Dylan ?']];
  const time = at => new Date(at).toLocaleTimeString(window.portfolioLang === 'en' ? 'en-GB' : 'fr-FR', {hour: '2-digit', minute: '2-digit'});
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const end = () => { log.scrollTop = log.scrollHeight; };
  function bubble(m, fresh) {
    const box = el('div', `chat-message ${m.role}${fresh ? ' enter' : ''}`);
    box.append(el('span', 'chat-role', t(m.role === 'user' ? 'Vous' : 'Assistant')), el('p', '', m.key ? t(m.key) : m.text));
    if (m.links?.length) { const links = el('div', 'chat-links'); m.links.forEach(l => { const a = el('a', '', l.title); a.href = l.url; if (!l.url.startsWith(location.origin) && /^https?:/.test(l.url)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; } links.append(a); }); box.append(links); }
    if (m.retry) { const links = el('div', 'chat-links'), b = el('button', '', t('Réessayer')); b.type = 'button'; b.addEventListener('click', () => { items = items.filter(x => x !== m); ask(m.retry, true); }); links.append(b); box.append(links); }
    const when = el('time', '', time(m.at)); when.dateTime = new Date(m.at).toISOString(); box.append(when);
    log.append(box); end();
  }
  const add = m => { m.at = Date.now(); items.push(m); if (items.length > 60) items = items.slice(-60); store.set('items', items); bubble(m, true); };
  // Suggestions appear with the first message only, then leave the conversation alone.
  function suggest(list) { tips.replaceChildren(...list.map(([label, q]) => { const b = el('button', '', t(label)); b.type = 'button'; b.addEventListener('click', () => ask(t(q))); return b; })); end(); }
  function draw() {
    log.replaceChildren(); bubble({role: 'assistant', key: 'Bonjour, je suis l’assistant de Dylan, une IA. Posez-moi vos questions sur ses services, ses prix, ses projets ou son parcours.', at: items[0]?.at || Date.now()});
    items.forEach(m => bubble(m)); items.length ? tips.replaceChildren() : suggest(opening);
  }
  // Links stay inside the site being read, whatever its address.
  const link = s => { const path = s.url.match(/\/portfolio-editorial\/(.*)$/)?.[1]; return {title: s.title, url: path === undefined ? s.url : new URL(root + path || './', location.href).href}; };
  async function ask(question, again) {
    question = question.trim(); if (busy || !question) return; busy = true; form.querySelector('button').disabled = true; tips.replaceChildren();
    const mine = ++round, history = items.filter(m => m.text && !m.retry).slice(-4).map(m => ({role: m.role, content: m.text.slice(0, 600)}));
    if (again) draw(); else add({role: 'user', text: question}); if (again) history.pop(); input.value = ''; grow();
    const typing = el('div', 'chat-typing'); typing.append(el('span', 'sr-only', t('L’assistant écrit')), el('i'), el('i'), el('i')); log.append(typing); end();
    try {
      const data = await window.portfolioApi({action: 'chat', question, history});
      if (mine !== round) return; typing.remove();
      add({role: 'assistant', text: data.answer, links: (data.sources || []).slice(0, 2).map(link)});
    } catch (e) {
      if (mine !== round) return; typing.remove();
      add({role: 'assistant', key: e.status === 429 ? 'Beaucoup de questions arrivent en ce moment. Réessayez dans quelques minutes ou laissez un message à Dylan.' : 'Je n’arrive pas à répondre pour l’instant. Réessayez ou laissez un message à Dylan.', retry: question});
    } finally { if (mine === round) { busy = false; form.querySelector('button').disabled = false; end(); } }
  }
  const grow = () => { input.style.height = 'auto'; input.style.height = Math.min(120, input.scrollHeight) + 'px'; };
  input.addEventListener('input', grow);
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
  form.addEventListener('submit', e => { e.preventDefault(); ask(input.value); });
  $('.chat-clear').addEventListener('click', () => { round++; busy = false; form.querySelector('button').disabled = false; items = []; store.set('items', items); showLead(false); draw(); input.focus(); });

  // Leave a message, without leaving the conversation
  function showLead(on) { lead.hidden = !on; [log, tips, form, human].forEach(n => { n.hidden = on; }); if (on) { const last = items.findLast(m => m.role === 'user')?.text; const field = n => lead.elements.namedItem(n); if (last && !field('brief').value) field('brief').value = last; field('name').focus(); } else end(); }
  human.addEventListener('click', () => showLead(true));
  $('.chat-lead-back').addEventListener('click', () => { showLead(false); input.focus(); });
  lead.addEventListener('submit', async e => {
    e.preventDefault(); if (!lead.reportValidity()) return;
    const f = Object.fromEntries(new FormData(lead)), mark = JSON.stringify(f), button = lead.querySelector('[type=submit]'), error = $('.chat-lead-error');
    if (sentLead && sentLead !== mark) requestId = crypto.randomUUID(); sentLead = mark; button.disabled = true; error.hidden = true;
    try { const data = await window.portfolioApi({action: 'enquiry', requestId, ...f}); if (!data.ok) throw Error('not_saved'); lead.reset(); requestId = crypto.randomUUID(); sentLead = ''; showLead(false); add({role: 'assistant', key: 'C’est envoyé. Dylan a reçu votre message et vous répond par e-mail.'}); input.focus(); }
    catch (x) { error.textContent = t(x.status === 429 ? 'Trop de demandes rapprochées. Réessayez dans quelques minutes.' : 'Votre demande n’a pas pu être enregistrée. Réessayez ou écrivez-moi par e-mail.'); error.hidden = false; }
    finally { button.disabled = false; }
  });

  // The keyboard hides part of the screen without changing the height of the page: the panel follows what is really visible.
  const eye = window.visualViewport, touch = matchMedia('(pointer: coarse)').matches;
  const fit = () => {
    if (panel.hidden || !eye || eye.scale > 1.05) return;
    const hidden = Math.max(0, Math.round(innerHeight - eye.height - eye.offsetTop)), up = innerHeight - eye.height > 120;
    panel.style.setProperty('--seen', Math.round(eye.height) + 'px');
    panel.style.setProperty('--from', Math.round(eye.offsetTop) + 'px');
    panel.style.setProperty('--under', hidden + 'px');
    if (chat.classList.contains('chat-typing-on') !== up) { chat.classList.toggle('chat-typing-on', up); if (!lead.hidden) document.activeElement?.scrollIntoView?.({block: 'nearest'}); else end(); }
  };
  eye?.addEventListener('resize', fit); eye?.addEventListener('scroll', fit); addEventListener('resize', fit);
  // Some keyboards settle after the focus, without any event.
  panel.addEventListener('focusin', () => [60, 250, 500].forEach(ms => setTimeout(fit, ms)));
  panel.addEventListener('focusout', () => setTimeout(fit, 250));

  // With a mouse, a field of dots wakes up around the pointer. It draws only while the mouse is here, never on a phone or with reduced motion.
  const field = $('.chat-dots'), pen = field.getContext('2d');
  if (pen && matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const GAP = 22, REACH = 130, at = {x: 0, y: 0, tx: 0, ty: 0};
    let dots = [], w = 0, h = 0, inside = false, frame = 0, still = 0;
    const size = () => { const k = Math.min(devicePixelRatio, 2); w = panel.clientWidth; h = panel.clientHeight; field.width = w * k; field.height = h * k; pen.setTransform(k, 0, 0, k, 0, 0); dots = []; for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) dots.push({x, y, px: x, py: y, vx: 0, vy: 0}); };
    const draw = () => {
      let moving = 0;
      at.x += (at.tx - at.x) * .16; at.y += (at.ty - at.y) * .16; pen.clearRect(0, 0, w, h);
      for (const d of dots) {
        const dx = d.x - at.x, dy = d.y - at.y, far = Math.hypot(dx, dy) || 1, near = inside ? Math.max(0, 1 - far / REACH) : 0;
        d.vx = (d.vx + (d.x + dx / far * near * 14 - d.px) * .12) * .78; d.vy = (d.vy + (d.y + dy / far * near * 14 - d.py) * .12) * .78;
        d.px += d.vx; d.py += d.vy; moving = Math.max(moving, Math.abs(d.vx), Math.abs(d.vy));
        if (near < .02 && Math.abs(d.px - d.x) < .3 && Math.abs(d.py - d.y) < .3) continue;
        pen.globalAlpha = .12 + near * .55; pen.fillStyle = near > .62 ? '#ff4a12' : '#15130f';
        pen.beginPath(); pen.arc(d.px, d.py, 1 + near * 1.9, 0, 7); pen.fill();
      }
      still = moving < .02 && Math.hypot(at.tx - at.x, at.ty - at.y) < .3 ? still + 1 : 0;
      frame = panel.hidden || still > 20 ? 0 : requestAnimationFrame(draw);
    };
    const wake = () => { still = 0; frame ||= requestAnimationFrame(draw); };
    panel.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = panel.getBoundingClientRect(); at.tx = e.clientX - r.left; at.ty = e.clientY - r.top; if (!inside) { if (w !== panel.clientWidth || h !== panel.clientHeight) size(); at.x = at.tx; at.y = at.ty; inside = true; field.classList.add('on'); } wake(); });
    panel.addEventListener('pointerleave', () => { inside = false; field.classList.remove('on'); wake(); });
    addEventListener('resize', () => { w = 0; inside = false; });
  }

  // Window
  const setChat = (open, focus = true) => { panel.hidden = !open; chat.classList.toggle('chat-open', open); launcher.setAttribute('aria-expanded', String(open)); store.set('open', open); document.documentElement.classList.toggle('chat-covers', open && matchMedia('(max-width: 640px)').matches); if (open) { hideTeaser(); badge.hidden = true; fit(); end(); if (focus) (touch ? panel : input).focus({preventScroll: true}); } else if (focus) launcher.focus({preventScroll: true}); };
  const hideTeaser = () => { teaser.hidden = true; badge.hidden = true; store.set('teased', true); };
  launcher.addEventListener('click', () => setChat(panel.hidden));
  $('.chat-close').addEventListener('click', () => setChat(false));
  $('.chat-teaser-open').addEventListener('click', () => setChat(true));
  $('.chat-teaser-close').addEventListener('click', () => { hideTeaser(); launcher.focus({preventScroll: true}); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) setChat(false); });
  document.addEventListener('portfolio:language', () => { if (!busy) draw(); });
  draw();
  if (store.get('open', false) && matchMedia('(min-width: 1001px)').matches) setChat(true, false);
  else if (!store.get('teased', false) && !document.body.classList.contains('page-contact')) setTimeout(() => { if (panel.hidden) { teaser.hidden = false; badge.hidden = false; store.set('teased', true);
    // On a phone the invitation never stays over the text: it leaves after 6 s or as soon as the reader scrolls. The badge remains.
    if (matchMedia('(max-width: 640px)').matches) { const y = scrollY, leave = () => { if (document.activeElement && teaser.contains(document.activeElement)) return; teaser.hidden = true; removeEventListener('scroll', moved); }, moved = () => { if (Math.abs(scrollY - y) > 60) leave(); }; addEventListener('scroll', moved, {passive: true}); setTimeout(leave, 6000); }
  } }, 6000);
})();
