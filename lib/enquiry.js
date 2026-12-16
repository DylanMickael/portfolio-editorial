// Quote requests and orders go to the Supabase "enquiry" action.
import { API } from './config';

export const refOf = id => 'CMD-' + id.replace(/-/g, '').slice(0, 6).toUpperCase();
export const uuid = () => crypto.randomUUID?.() ?? '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16));

export async function sendEnquiry(body, locale) {
  const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, action: 'enquiry', locale: locale === 'en' ? 'en' : 'fr' }), signal: AbortSignal.timeout(20000) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(Error(d.error || 'failed'), { status: r.status });
  return d;
}

/** Checks the required fields of a form; returns { fieldName: message } for the invalid ones. */
export function validate(form, js) {
  const errors = {};
  for (const el of form.querySelectorAll('[required]')) {
    let msg = '';
    if (el.type === 'checkbox') { if (!el.checked && !el.closest('[hidden]')) msg = js.consent; }
    else if (!el.value.trim()) msg = js.required;
    else if (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value)) msg = js.email;
    else if (el.minLength > 0 && el.value.trim().length < el.minLength) msg = js.short;
    if (msg) errors[el.name] = msg;
  }
  const first = Object.keys(errors)[0];
  if (first) form.elements[first]?.focus();
  return errors;
}
