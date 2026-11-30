(()=>{
// Formats the ranges of pricing.json. Used by the build (HTML, knowledge base) and shipped to the browser.
function formatRange([min, max], lang = 'fr', currency = 'MGA', rate = 5050) {
  const fr = lang === 'fr';
  if (currency === 'EUR') {
    const n = v => (Math.round(v / rate / 10) * 10).toLocaleString(fr ? 'fr-FR' : 'en-GB').replace(/[  ]/g, ' ');
    return fr ? `${n(min)} à ${n(max)} €` : `€${n(min)} to €${n(max)}`;
  }
  const n = v => (v >= 1e6 ? String(v / 1e6).replace('.', fr ? ',' : '.') : (v / 1e3) + (fr ? ' 000' : ',000'));
  if (min >= 1e6) return fr ? `${n(min)} à ${n(max)} M Ar` : `MGA ${n(min)}M to ${n(max)}M`;
  if (max >= 1e6) return fr ? `${n(min)} Ar à ${n(max)} M Ar` : `MGA ${n(min)} to ${n(max)}M`;
  return fr ? `${n(min)} à ${n(max)} Ar` : `MGA ${n(min)} to ${n(max)}`;
}
const fullRange = scopes => [Math.min(...scopes.map(s => s[0])), Math.max(...scopes.map(s => s[1]))];
window.formatRange=formatRange;window.fullRange=fullRange;window.PORTFOLIO_PRICING={"rate":5050,"services":{"presence":{"scopes":[[2500000,3500000],[3500000,5500000],[5500000,8000000]]},"digital":{"scopes":[[6000000,9000000],[9000000,14000000],[14000000,20000000]]},"automation":{"scopes":[[3000000,4500000],[4500000,8000000],[8000000,12000000]]},"training":{"scopes":[[800000,1200000],[1500000,2500000],[4000000,6000000]]},"advisory":{"scopes":[[500000,900000],[1200000,2000000],[600000,1500000]],"monthly":2}}};
})();
