'use client';
// The assistant: a launcher pill and a chat panel (Supabase action "chat").
// From the first portfolio: with a mouse, a field of dots wakes up around the pointer inside the open chat.
import { Fragment, useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/icons';
import { API } from '@/lib/config';
import { cx } from '@/lib/cx';

const session = {
  get(key, fallback) { try { return JSON.parse(sessionStorage.getItem('dr-chat-' + key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { sessionStorage.setItem('dr-chat-' + key, JSON.stringify(value)); } catch {} },
};

/** Dots that move away from the pointer; drawn only while the pointer is inside the open chat. */
function useDotField(box, field, open) {
  const isOpen = useRef(open);
  isOpen.current = open;
  useEffect(() => {
    const panel = box.current, canvas = field.current, pen = canvas?.getContext('2d');
    if (!pen || !matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const GAP = 22, REACH = 130, at = { x: 0, y: 0, tx: 0, ty: 0 };
    const cssVar = (name, fallback) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
    let dots = [], w = 0, h = 0, inside = false, frame = 0, still = 0, accent = '', ink = '';
    const size = () => {
      const k = Math.min(devicePixelRatio, 2);
      w = panel.clientWidth; h = panel.clientHeight;
      canvas.width = w * k; canvas.height = h * k;
      pen.setTransform(k, 0, 0, k, 0, 0);
      dots = [];
      for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) dots.push({ x, y, px: x, py: y, vx: 0, vy: 0 });
      accent = cssVar('--teal', '#f2541b'); ink = cssVar('--ink', '#15130f');
    };
    const draw = () => {
      let moving = 0;
      at.x += (at.tx - at.x) * 0.16; at.y += (at.ty - at.y) * 0.16;
      pen.clearRect(0, 0, w, h);
      for (const d of dots) {
        const dx = d.x - at.x, dy = d.y - at.y, far = Math.hypot(dx, dy) || 1, near = inside ? Math.max(0, 1 - far / REACH) : 0;
        d.vx = (d.vx + (d.x + (dx / far) * near * 14 - d.px) * 0.12) * 0.78;
        d.vy = (d.vy + (d.y + (dy / far) * near * 14 - d.py) * 0.12) * 0.78;
        d.px += d.vx; d.py += d.vy;
        moving = Math.max(moving, Math.abs(d.vx), Math.abs(d.vy));
        if (near < 0.02 && Math.abs(d.px - d.x) < 0.3 && Math.abs(d.py - d.y) < 0.3) continue;
        pen.globalAlpha = 0.12 + near * 0.55;
        pen.fillStyle = near > 0.62 ? accent : ink;
        pen.beginPath(); pen.arc(d.px, d.py, 1 + near * 1.9, 0, 7); pen.fill();
      }
      still = moving < 0.02 && Math.hypot(at.tx - at.x, at.ty - at.y) < 0.3 ? still + 1 : 0;
      frame = !isOpen.current || still > 20 ? 0 : requestAnimationFrame(draw);
    };
    const wake = () => { still = 0; frame ||= requestAnimationFrame(draw); };
    const move = e => {
      if (e.pointerType !== 'mouse') return;
      const r = panel.getBoundingClientRect();
      at.tx = e.clientX - r.left; at.ty = e.clientY - r.top;
      if (!inside) {
        if (w !== panel.clientWidth || h !== panel.clientHeight) size();
        at.x = at.tx; at.y = at.ty; inside = true; canvas.classList.add('on');
      }
      wake();
    };
    const leave = () => { inside = false; canvas.classList.remove('on'); wake(); };
    const resize = () => { w = 0; inside = false; };
    panel.addEventListener('pointermove', move);
    panel.addEventListener('pointerleave', leave);
    addEventListener('resize', resize);
    return () => { cancelAnimationFrame(frame); panel.removeEventListener('pointermove', move); panel.removeEventListener('pointerleave', leave); removeEventListener('resize', resize); };
  }, [box, field]);
}

export default function Chat({ t, js, locale }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]); // { role, text, links?, pending? }
  const [busy, setBusy] = useState(false);
  const box = useRef(null), field = useRef(null), body = useRef(null), input = useRef(null), launcher = useRef(null);
  useDotField(box, field, open);

  useEffect(() => { setMessages(session.get('h', []).map(m => ({ role: m.role, text: m.content }))); }, []);
  useEffect(() => { if (open) setTimeout(() => input.current?.focus(), 60); }, [open]);
  useEffect(() => { if (body.current) body.current.scrollTop = body.current.scrollHeight; }, [messages]);
  useEffect(() => {
    const esc = e => { if (e.key === 'Escape' && open) { setOpen(false); launcher.current?.focus(); } };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [open]);

  async function send(question) {
    const q = question.trim();
    if (!q || busy) return;
    setBusy(true);
    const history = session.get('h', []);
    setMessages(m => [...m, { role: 'user', text: q }, { role: 'assistant', text: js.chatWait, pending: true }]);
    let reply;
    try {
      const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'chat', question: q, history: history.slice(-4), locale: locale === 'en' ? 'en' : 'fr' }), signal: AbortSignal.timeout(30000) });
      const data = await r.json();
      if (!r.ok) throw Error(data.error);
      reply = { role: 'assistant', text: data.answer, links: (data.sources || []).slice(0, 2).map(s => ({ url: s.url, title: s.title })) };
      session.set('h', [...history, { role: 'user', content: q }, { role: 'assistant', content: data.answer }].slice(-8));
    } catch {
      reply = { role: 'assistant', text: js.chatError };
    }
    setMessages(m => [...m.slice(0, -1), reply]);
    setBusy(false);
  }

  const close = () => { setOpen(false); launcher.current?.focus(); };
  return (
    <>
      <button ref={launcher} className="ask ask1" id="ask" type="button" aria-expanded={open} aria-controls="chat" aria-label={t.launcher} onClick={() => setOpen(!open)}>
        <svg className="ask-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v10a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17h0A1.5 1.5 0 0 1 4 15.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M8 9h8M8 12.5h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        <span className="ask-t1">{t.launcher}</span>
      </button>
      <section ref={box} className={cx('chat', open && 'open', busy && 'busy')} id="chat" role="dialog" aria-label={t.title} inert={!open}>
        <canvas ref={field} className="chat-dots" aria-hidden="true" />
        <div className="chat-h">
          <span className="ch-av4" aria-hidden="true"><svg className="cb" viewBox="10 10 80 80" aria-hidden="true"><g className="cb-b"><path className="cb-l cb-1" d="M30.79 85.11V46.56c0-5.46 6.04-11.21 10.11-11.21h18.21c4.62 0 10.19 4.76 10.19 11.44" /><path className="cb-l cb-2" d="M13.46 65.04h44.57c5.45 0 11.21-6.04 11.21-10.11v-9.32c0-4.62-4.22-10.19-10.9-10.19" /></g><circle className="cb-c" cx="42.5" cy="50.7" r="1.9" /><circle className="cb-c" cx="49.9" cy="50.7" r="1.9" /><circle className="cb-c" cx="57.3" cy="50.7" r="1.9" /></svg></span>
          <div><b>{t.title}</b><small>{t.sub}</small></div>
          <button className="ico" type="button" id="chatx" aria-label={t.close} onClick={close}><Icon id="x" /></button>
        </div>
        <div className="chat-b" id="chatb" aria-live="polite" ref={body}>
          <div className="a">{t.hello}</div>
          {messages.length === 0 && <div className="chat-s">{t.suggestions.map(s => <button key={s} type="button" onClick={() => send(s)}>{s}</button>)}</div>}
          {messages.map((m, i) => m.pending ? (
            <div key={i} className="a wait" role="status" aria-label={t.thinking}><i /><i /><i /></div>
          ) : (
            <div key={i} className={m.role === 'user' ? 'q' : 'a'}>
              {m.text}
              {m.links?.length > 0 && <small>{m.links.map((link, j) => <Fragment key={link.url}>{j > 0 && ' · '}<a href={link.url}>{link.title}</a></Fragment>)}</small>}
            </div>
          ))}
        </div>
        <form className="chat-f" id="chatf" onSubmit={e => { e.preventDefault(); const q = input.current.value; input.current.value = ''; send(q); }}>
          <input ref={input} name="q" autoComplete="off" maxLength="500" placeholder={t.placeholder} aria-label={t.placeholder} />
          <button type="submit" aria-label={t.send}><Icon id="sd" /></button>
        </form>
      </section>
    </>
  );
}
