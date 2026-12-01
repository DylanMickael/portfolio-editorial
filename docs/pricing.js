(()=>{
// Formats the prices of pricing.json. Used by the build (HTML, knowledge base) and shipped to the browser.
function formatPrice(value, lang = 'fr', currency = 'MGA', rate = 5050) {
  const fr = lang === 'fr';
  const n = v => v.toLocaleString(fr ? 'fr-FR' : 'en-GB').replace(/[  ]/g, ' ');
  if (currency === 'EUR') { const e = Math.round(value / rate / 5) * 5; return fr ? `${n(e)} €` : `€${n(e)}`; }
  return fr ? `${n(value)} Ar` : `MGA ${n(value)}`;
}
window.formatPrice=formatPrice;window.PORTFOLIO_PRICING={"rate":4980,"services":{"presence":{"packs":[699000,1200000,2000000]},"digital":{"packs":[990000,1500000,2000000]},"automation":{"packs":[699000,1100000,1800000]},"training":{"packs":[49000,179000,399000]},"advisory":{"packs":[699000,990000,1900000]}}};
window.PORTFOLIO_PACKS={"presence":["Essentiel","Complet","Sur mesure"],"digital":["Un processus","Un service","Plusieurs services"],"automation":["Une tâche","Un flux complet","Agents IA"],"training":["Contenu","Contenu + cours présentiel","Contenu + accompagnement"],"advisory":["Diagnostic","Un mois","Trois mois"]};
})();
