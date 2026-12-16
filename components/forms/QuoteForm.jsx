'use client';
// Quote request (/contact/). ?service=<key>&pack=<0-2> preselects the service and notes the chosen pack.
import { useEffect, useRef, useState } from 'react';
import { Field, Honeypot, RadioPick } from './Field';
import { Rich } from '@/components/ui/text';
import { fill } from '@/lib/format';
import { refOf, sendEnquiry, uuid, validate } from '@/lib/enquiry';

export default function QuoteForm({ l, C, js, done, contactEmail }) {
  const [service, setService] = useState(C.services[0][0]);
  const [estimate, setEstimate] = useState('');
  const [packNote, setPackNote] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ busy: false, message: '', ref: '' });
  const id = useRef(null), form = useRef(null), doneBox = useRef(null);

  useEffect(() => {
    id.current = uuid();
    const p = new URLSearchParams(location.search), s = p.get('service'), pack = p.get('pack');
    if (s && C.services.some(([k]) => k === s)) setService(s);
    if (s && /^[0-2]$/.test(pack || '')) { setEstimate(`${s}:${pack}`); setPackNote(fill(C.packChoice, { pack: +pack + 1 })); }
  }, [C]);
  useEffect(() => { if (status.ref) doneBox.current?.scrollIntoView({ block: 'center' }); }, [status.ref]);

  async function submit(e) {
    e.preventDefault();
    const found = validate(form.current, js);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus({ busy: true, message: '', ref: '' });
    try {
      await sendEnquiry({ ...Object.fromEntries(new FormData(form.current)), requestId: id.current }, l);
      setStatus({ busy: false, message: '', ref: refOf(id.current) });
    } catch (err) {
      setStatus({ busy: false, message: err.status === 429 ? js.rateLimited : `${js.offline.split('.')[0]}. ${contactEmail}`, ref: '' });
    }
  }

  const invalid = name => (name in errors ? { 'aria-invalid': true } : {});
  return (
    <div>
      <form className="form" id="quote" noValidate ref={form} onSubmit={submit} hidden={!!status.ref}>
        <h2 className="text-[clamp(28px,3vw,40px)]">{C.formTitle}</h2>
        <Field label={<span className="lb" id="svc-l">{C.service}</span>}>
          <RadioPick id="svc" labelledBy="svc-l" options={C.services} value={service} onChange={setService} />
          <input type="hidden" name="service" value={service} />
        </Field>
        <p className="alert" id="packnote" hidden={!packNote}>{packNote}</p><input type="hidden" name="estimate" value={estimate} />
        <Field id="q-brief" label={C.brief} hint={C.briefHint} error={errors.brief}><textarea id="q-brief" name="brief" required minLength="10" maxLength="4000" {...invalid('brief')} /></Field>
        <div className="f2">
          <Field id="q-budget" label={C.budget}><select id="q-budget" name="budget">{C.budgets.map(([v, label]) => <option key={v} value={v}>{label}</option>)}</select></Field>
          <Field id="q-time" label={C.timeline} hint={C.timelineHint}><input id="q-time" name="timeline" maxLength="120" /></Field>
        </div>
        <div className="f2">
          <Field id="q-name" label={C.name} error={errors.name}><input id="q-name" name="name" required maxLength="120" autoComplete="name" {...invalid('name')} /></Field>
          <Field id="q-org" label={C.org} hint={C.orgHint}><input id="q-org" name="organisation" maxLength="160" autoComplete="organization" /></Field>
        </div>
        <div className="f2">
          <Field id="q-email" label={C.email} error={errors.email}><input id="q-email" name="email" type="email" required maxLength="254" autoComplete="email" {...invalid('email')} /></Field>
          <Field id="q-phone" label={C.phone} hint={C.phoneHint}><input id="q-phone" name="phone" type="tel" maxLength="40" autoComplete="tel" /></Field>
        </div>
        <Honeypot />
        <p className="note mt-0"><Rich text={C.privacy} l={l} /></p>
        <div><button className="btn p" type="submit" disabled={status.busy}>{C.submit}</button></div>
        <p className="alert" id="q-msg" role="status" hidden={!status.message}>{status.message}</p>
      </form>
      <div id="q-done" hidden={!status.ref} ref={doneBox}>
        <div className="ref"><span className="status g"><i />{done.title}</span><b id="q-ref">{status.ref}</b></div>
        <p className="sub mt-6">{done.text}</p>
      </div>
    </div>
  );
}
