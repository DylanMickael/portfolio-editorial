// Formats the prices of pricing.json. Used by the build (HTML, knowledge base) and shipped to the browser.
export function formatPrice(value, lang = 'fr', currency = 'MGA', rate = 5050) {
  const fr = lang === 'fr';
  const n = v => v.toLocaleString(fr ? 'fr-FR' : 'en-GB').replace(/[  ]/g, ' ');
  if (currency === 'EUR') { const e = Math.round(value / rate / 5) * 5; return fr ? `${n(e)} €` : `€${n(e)}`; }
  return fr ? `${n(value)} Ar` : `MGA ${n(value)}`;
}
