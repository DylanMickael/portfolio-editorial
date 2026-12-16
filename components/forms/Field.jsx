// Labelled form field with hint and inline error.
export function Field({ id, label, hint, error, children }) {
  return (
    <div className="field">
      {id ? <label htmlFor={id}>{label}</label> : label}
      {children}
      {hint && <span className="hint">{hint}</span>}
      {error && <span className="err">{error}</span>}
    </div>
  );
}

/** Buttons acting as one radio group. */
export function RadioPick({ id, labelledBy, options, value, onChange }) {
  return (
    <div className="pick" role="radiogroup" aria-labelledby={labelledBy} id={id}>
      {options.map(([v, label]) => <button key={v} type="button" role="radio" aria-checked={v === value} data-v={v} onClick={() => onChange(v)}>{label}</button>)}
    </div>
  );
}

/** Field that bots fill and people never see. */
export const Honeypot = () => <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />;
