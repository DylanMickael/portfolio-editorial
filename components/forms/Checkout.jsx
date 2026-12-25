'use client';
// Checkout (/commande/): one page, four states driven by the URL.
//   ?item=<id>  order form   ->   ?ref=<ref>  payment instructions, then "done" once the proof is sent.
// Orders are kept in localStorage so a customer can come back to the payment step.
// If the API is unreachable, the order still gets a reference and goes through WhatsApp.
import { useEffect, useState } from 'react';
import { Field, Honeypot, RadioPick } from './Field';
import { Icon } from '@/components/ui/icons';
import { Button } from '@/components/ui/blocks';
import { CopyButton } from '@/components/ui/interactive';
import { Rich } from '@/components/ui/text';
import { fill } from '@/lib/format';
import { refOf, sendEnquiry, uuid, validate } from '@/lib/enquiry';

const KEY = 'dr-orders';
const orders = {
  all() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } },
  get(ref) { return this.all()[ref]; },
  put(o) { const a = this.all(); a[o.ref] = o; try { localStorage.setItem(KEY, JSON.stringify(a)); } catch {} },
};

/** Reads the URL into a view: { name: 'empty'|'form'|'pay'|'done', item?, order?, resume? } */
function route(items) {
  const p = new URLSearchParams(location.search), ref = p.get('ref'), item = items.find(i => i.id === p.get('item'));
  const order = ref && orders.get(ref);
  if (order) return { name: order.state === 'done' ? 'done' : 'pay', order };
  if (item) return { name: 'form', item };
  const resume = Object.values(orders.all()).filter(o => o.state !== 'done').sort((a, b) => b.at - a.at)[0];
  return { name: 'empty', resume };
}

const Stepper = ({ steps, at, finished }) => (
  <ol className="stepper" id="stepper">
    {steps.map((s, i) => <li key={s} aria-current={i === at ? 'step' : undefined} className={i < at || finished ? 'done' : undefined}><b>{i + 1}</b>{s}</li>)}
  </ol>
);

function OrderForm({ l, K, js, item, onPlaced }) {
  const [method, setMethod] = useState('mvola');
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  // Free guide: e-mail only, no payment step; the order goes straight to « done ».
  const submitLabel = item.free ? K.submitFree : item.payNow ? fill(K.submitPay, { amount: item.arTxt }) : K.submitRequest;

  async function submit(e) {
    e.preventDefault();
    const f = e.currentTarget, found = validate(f, js);
    setErrors(found);
    if (Object.keys(found).length) return;
    const v = Object.fromEntries(new FormData(f)), id = uuid(), ref = refOf(id);
    setBusy(true);
    const order = { ref, id: item.id, name: item.name, option: item.option, eurTxt: item.eurTxt, arTxt: item.arTxt, payNow: item.payNow, free: !!item.free, method: item.payNow ? method : '', email: v.email, at: Date.now(), state: item.free ? 'done' : 'pay', offline: false };
    const brief = `Réf. ${ref} — Commande : ${item.name} — ${item.option} — ${item.eurTxt} (${item.arTxt}) — Paiement : ${item.free ? 'gratuit, envoyer le guide par e-mail' : order.method || 'après date'} — Langue : ${l}${v.waiver ? ' — Renonciation rétractation acceptée ' + new Date().toISOString() : ''}`;
    try {
      await sendEnquiry({ requestId: id, name: v.name, email: v.email, phone: v.phone, website: v.website, service: item.api, brief }, l);
    } catch (err) {
      if (err.status === 429) { setMessage(js.rateLimited); setBusy(false); return; }
      order.offline = true;
    }
    orders.put(order);
    setBusy(false);
    onPlaced(order);
  }

  const err = name => errors[name] && <span className="err">{errors[name]}</span>;
  const invalid = name => (name in errors ? { 'aria-invalid': true } : {});
  return (
    <div className="co" id="co-form-w">
      <form className="form" id="co-form" noValidate onSubmit={submit}>
        <div className="f2">
          <Field id="c-name" label={K.name} error={errors.name}><input id="c-name" name="name" required maxLength="120" autoComplete="name" {...invalid('name')} /></Field>
          <Field id="c-email" label={K.email} hint={K.emailHint} error={errors.email}><input id="c-email" name="email" type="email" required maxLength="254" autoComplete="email" {...invalid('email')} /></Field>
        </div>
        <Field id="c-phone" label={K.phone} hint={K.phoneHint}><input id="c-phone" name="phone" type="tel" maxLength="40" autoComplete="tel" placeholder="+261" /></Field>
        <div className="field" id="c-pay" hidden={!item.payNow}><span className="lb" id="m-l">{K.method}</span><RadioPick id="methods" labelledBy="m-l" options={Object.entries(K.methods)} value={method} onChange={setMethod} /></div>
        <Honeypot />
        <label className="check"><input type="checkbox" name="terms" required {...invalid('terms')} /><span><Rich text={K.terms} l={l} /></span>{err('terms')}</label>
        <label className="check" id="c-waiver" hidden={!item.digital}><input type="checkbox" name="waiver" required {...invalid('waiver')} /><span>{K.waiver}</span>{err('waiver')}</label>
        <div><button className="btn p" type="submit" id="c-submit" disabled={busy}>{busy ? js.sending : submitLabel}</button><p className="note" id="c-note">{item.free ? K.freeNote : item.payNow ? K.noCharge : K.requestNote}</p></div>
        <p className="alert" id="c-msg" role="status" hidden={!message}>{message}</p>
      </form>
      <aside className="sumc"><h3>{K.summary}</h3>
        <div id="c-sum">
          <div className="li"><b>{item.name}</b></div>
          <div className="li"><span>{K.option}</span><span>{item.option}</span></div>
          <div className="tt"><span>{K.total}</span><b>{item.eurTxt}<small>{item.arTxt}</small></b></div>
        </div>
        <a className="lnk" id="c-change" href={item.href}>{K.change}<Icon id="ar" /></a>
      </aside>
    </div>
  );
}

function Payment({ K, js, contact, payee, order: o, onDone }) {
  const message = fill(o.payNow ? js.waOrder : js.waRequest, { ref: o.ref, item: `${o.name}, ${o.option}`, amount: o.payNow ? o.arTxt : '' });
  const mailBody = fill(o.payNow ? js.waOrder : js.waRequest, { ref: o.ref, item: `${o.name}, ${o.option}`, amount: o.arTxt });
  const digits = s => s.replace(/\s/g, '');
  const rows = [];
  if (o.payNow) {
    rows.push([K.amountLabel, o.arTxt, o.arTxt.replace(/\D/g, '')]);
    if (o.method === 'mvola') rows.push([K.toLabel, contact.mvola, digits(contact.mvola)]);
    if (o.method === 'orange') rows.push([K.toLabel, contact.orange, digits(contact.orange)]);
    if (o.method === 'taptap') rows.push([`${K.toLabel} · MVola`, contact.mvolaIntl, digits(contact.mvolaIntl)], [`${K.toLabel} · Orange Money`, contact.orangeIntl, digits(contact.orangeIntl)]);
    if (o.method !== 'bank') rows.push([K.nameLabel, payee, '']);
  } else rows.push([K.total, `${o.eurTxt} · ${o.arTxt}`, '']);
  const how = o.payNow ? { mvola: K.howMvola, orange: K.howOrange, taptap: K.howTaptap, bank: K.howBank }[o.method] : K.requestNote;
  return (
    <div id="co-pay">
      <div className="ref">
        <div><span className="k">{K.refLabel}</span><br /><b id="p-ref">{o.ref}</b></div>
        <CopyButton id="p-ref-c" value={o.ref} done={js.copied}><Icon id="cp" />{K.copy}</CopyButton>
        <span className="status ml-auto"><i /><span id="p-status">{o.payNow ? K.steps[1] : K.steps[0]}</span></span>
      </div>
      <p className="sub mt-5" id="p-text">{o.offline ? js.offline : o.payNow ? K.createdText : K.requestText}</p>
      <div className="ctl-g pay">
        <div>
          <div className="col-h"><h3 id="p-mtitle">{o.payNow ? K.methods[o.method] : o.name}</h3><span id="p-amount-meta">{o.payNow ? K.amountLabel : o.option}</span></div>
          <div id="p-rows">{rows.map(([k, v, copy]) => <div key={k} className="row"><div className="tx"><span>{k}</span><b>{v}</b></div>{copy && <CopyButton value={copy} done={js.copied}><Icon id="cp" />{K.copy}</CopyButton>}</div>)}</div>
          <p className="note" id="p-how">{how}</p><p className="note">{K.safety}</p>
        </div>
        <div>
          <div className="col-h"><h3>{K.proofTitle}</h3><span>WhatsApp</span></div><p>{K.proofText}</p>
          <div className="cta">
            <a className="btn a" id="p-wa" href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`} rel="noopener" target="_blank" onClick={() => { orders.put({ ...o, state: 'done' }); setTimeout(onDone, 400); }}><Icon id="wa" />{o.payNow ? K.proofCta : K.requestWa}</a>
            <a className="btn s" id="p-mail" href={`mailto:${contact.email}?subject=${encodeURIComponent(o.ref)}&body=${encodeURIComponent(mailBody)}`}>{K.proofEmail}</a>
          </div>
          <div className="col-h mt-10"><h3>{K.afterTitle}</h3></div>
          <ul className="log">{K.after.map(([b, s], i) => <li key={b}><span className="dotc">{i + 1}</span><span><b>{b}</b> · {s}</span><time /></li>)}</ul>
        </div>
      </div>
    </div>
  );
}

export default function Checkout({ l, K, js, items, contact, payee, shop }) {
  const [view, setView] = useState(null);
  useEffect(() => {
    const update = () => setView(route(items));
    update();
    addEventListener('popstate', update);
    return () => removeEventListener('popstate', update);
  }, [items]);
  const go = params => { const u = new URL(location.href); u.search = new URLSearchParams(params).toString(); history.pushState(null, '', u); setView(route(items)); };

  const name = view?.name;
  const at = { pay: 1, done: 2 }[name] ?? 0;
  const title = name === 'empty' ? K.emptyTitle : name === 'pay' ? fill(view.order.payNow ? K.createdTitle : K.requestTitle, { ref: view.order.ref }) : name === 'done' ? (view.order.free ? K.freeDoneTitle : K.doneTitle) : K.formTitle;
  const o = view?.order;
  return (
    <>
      <section className="ph pb-10"><div className="glow a" /><div className="dots" /><div className="w">
        <ol className="crumbs"><li><a href={shop.href}>{shop.label}</a></li><li aria-current="page">{K.title}</li></ol>
        <Stepper steps={K.steps} at={at} finished={name === 'done'} />
        <h1 id="co-h" className="text-[clamp(36px,4.4vw,64px)]">{title}</h1>
      </div></section>
      <section className="sec t0"><div className="w">
        <div id="co-empty" hidden={name !== 'empty'}>
          <p className="sub">{K.emptyText}</p>
          <div className="cta"><Button href={shop.href}>{shop.label}</Button></div>
          <div id="co-resume" hidden={!view?.resume} className="pilot mt-10">
            <div><h3>{K.resumeTitle}</h3><p id="co-resume-t">{view?.resume && `${view.resume.ref} · ${view.resume.name}, ${view.resume.option}`}</p></div>
            <a className="btn s" id="co-resume-a" href="#" onClick={e => { e.preventDefault(); go({ ref: view.resume.ref }); }}>{K.resume}</a>
          </div>
        </div>
        {name === 'form' && <OrderForm l={l} K={K} js={js} item={view.item} onPlaced={order => go({ ref: order.ref })} />}
        {name === 'pay' && <Payment K={K} js={js} contact={contact} payee={payee} order={o} onDone={() => go({ ref: o.ref })} />}
        <div id="co-done" hidden={name !== 'done'}>
          <p className="sub" id="d-text">{o && name === 'done' && `${o.ref} · ${o.name}, ${o.option}. ${o.free ? K.freeDoneText : o.payNow ? K.doneText : K.requestText}`}</p>
          <div className="cta"><Button href={shop.href}>{K.doneShop}</Button>{!o?.free && <Button href={shop.pay} kind="s">{shop.payLabel}</Button>}</div>
        </div>
      </div></section>
    </>
  );
}
