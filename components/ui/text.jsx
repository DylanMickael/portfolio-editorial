// Inline text formats used by the content files.
import { Fragment } from 'react';
import { href } from '@/lib/format';

const INLINE = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)|<span class="(ok|t)">(.+?)<\/span>|<br>/g;

/** Splits a content string into React nodes: **bold**, [label](/path/), <span class="ok|t">, <br>. */
function parse(text, l) {
  const out = [];
  let last = 0, i = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const [, bold, label, link, cls, span] = m;
    if (bold) out.push(<strong key={i++}>{bold}</strong>);
    else if (label) out.push(<a key={i++} href={href(l, link)}>{label}</a>);
    else if (cls) out.push(<span key={i++} className={cls}>{span}</span>);
    else out.push(<br key={i++} />);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Rich text from the content files, inside the element's own tag. */
export const Rich = ({ text = '', l = 'fr' }) => <Fragment>{parse(text, l)}</Fragment>;
