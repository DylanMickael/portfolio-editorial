// Night footer: brand, link columns, legal links.
import { href } from '@/lib/i18n';

const external = to => /^https?:/.test(to);
const resolve = (l, to) => (/^(https?:|mailto:)/.test(to) ? to : href(l, to));

export default function Footer({ l, t }) {
  const f = t.footer;
  return (
    <footer className="ft-w"><div className="w">
      <div className="ft-g">
        <div><a className="logo" href={href(l, '/')} aria-label={t.nav.homeLabel}><img src="/brand/mark.svg" alt="" width="28" height="28" /><b>{t.meta.brand}</b></a><p>{f.tagline}</p></div>
        {f.cols.map(c => (
          <div key={c.title}><h4>{c.title}</h4><ul>
            {c.links.map(([label, to]) => <li key={label}><a href={resolve(l, to)} {...(external(to) ? { rel: 'noopener', target: '_blank' } : {})}>{label}</a></li>)}
          </ul></div>
        ))}
      </div>
      <div className="ft"><span>© {new Date().getFullYear()} {f.rights}</span><nav aria-label={f.legalLabel}>{f.legal.map(([label, to]) => <a key={label} href={href(l, to)}>{label}</a>)}</nav></div>
    </div></footer>
  );
}
