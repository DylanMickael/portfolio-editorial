import { Label, Title } from './blocks';
import { Rich } from './text';
import { FaqList } from './interactive';
import { cx } from '@/lib/cx';

/** Questions section: title on the left, the list on the right. */
export default function Faq({ l, id = 'faq', label, title, sub, items, flush = true }) {
  return (
    <section className={cx('sec', flush && 't0')} id={id}><div className="w fq">
      <div><Label>{label}</Label><Title><Rich text={title} l={l} /></Title>{sub && <p><Rich text={sub} l={l} /></p>}</div>
      <FaqList items={items} l={l} />
    </div></section>
  );
}
