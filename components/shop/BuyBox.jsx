'use client';
// Product buy box: options, price and button label follow the chosen option; on phones a bar
// with the price sticks to the bottom while the box and the footer are out of view.
import { useEffect, useRef, useState } from 'react';
import { CheckList } from '@/components/ui/blocks';
import { Rich } from '@/components/ui/text';

const Price = ({ o }) => <>{o.wasText && <s className="was">{o.wasText}</s>}{o.eurText}<small>{o.arText}</small></>;

export default function BuyBox({ l, label, action, options, lines, fine }) {
  const [chosen, setChosen] = useState(0);
  const [bar, setBar] = useState(false);
  const box = useRef(null);
  const o = options[chosen];
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const seen = new Map();
    const io = new IntersectionObserver(es => { es.forEach(e => seen.set(e.target, e.isIntersecting)); setBar(![...seen.values()].some(Boolean)); });
    io.observe(box.current);
    const footer = document.querySelector('footer');
    if (footer) io.observe(footer);
    return () => io.disconnect();
  }, []);
  return (
    <aside className="buy" aria-label={label} ref={box}>
      <form action={action} method="get" className="buyf">
        <div className="opt" role="radiogroup">
          {options.map((x, i) => (
            <label key={x.id}>
              <input type="radio" name="item" value={x.id} checked={i === chosen} onChange={() => setChosen(i)} data-cta={x.cta} />
              <div><b>{x.name}</b><span>{x.text}</span></div>
              <em><Price o={x} /></em>
            </label>
          ))}
        </div>
        <div className="pp"><b data-price><Price o={o} /></b><span>{options[0].note || ''}</span></div>
        <button className="btn p full" type="submit" data-buy>{o.cta}</button>
        <div className={bar ? 'buybar on' : 'buybar'}><b><Price o={o} /></b><button className="btn p" type="submit">{o.cta}</button></div>
        <CheckList items={lines} l={l} />
        <p className="fine"><Rich text={fine} l={l} /></p>
      </form>
    </aside>
  );
}
