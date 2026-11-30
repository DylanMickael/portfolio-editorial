// Lists every French string of the page that has no English entry, and entries no longer used.
import {readFile} from 'node:fs/promises';
export async function audit() {
  const html = (await readFile('index.html', 'utf8')).replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '');
  const decode = s => s.replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ');
  const strings = new Set();
  for (const m of html.matchAll(/>([^<]+)</g)) strings.add(decode(m[1]).trim());
  for (const m of html.matchAll(/\s(?:alt|aria-label|placeholder)="([^"]+)"/g)) strings.add(decode(m[1]));
  strings.add(decode(html.match(/<meta name="description" content="([^"]+)"/)[1]));
  const js = (await Promise.all(['features.js', 'motion.js', 'points.js', 'locale.js'].map(f => readFile(f, 'utf8')))).join('\n');
  for (const m of js.matchAll(/\bt\('([^']+)'\)/g)) strings.add(m[1]);
  for (const m of js.matchAll(/\bt\((?:[^'()]|\([^()]*\))*\?'([^']+)':'([^']+)'\)/g)) { strings.add(m[1]); strings.add(m[2]); }
  for (const block of [js.match(/packNames=\{[\s\S]*?\};/)?.[0], js.match(/stepNames=\[[^\]]+\]/)?.[0]]) for (const m of (block || '').matchAll(/'([^']+)'/g)) strings.add(m[1]);
  for (const m of html.matchAll(/data-cursor="([^"]+)"/g)) strings.add(m[1]);
  for (const m of js.matchAll(/\['([^']+)', (?:site|tool|flow|voice)\]/g)) strings.add(m[1]);
  for (const s of ['Fermer', 'Menu']) strings.add(s);
  for (const m of html.matchAll(/data-question="([^"]+)"/g)) strings.add(m[1]);
  const dict = JSON.parse(await readFile('locales/en.json', 'utf8'));
  const ignore = /^(\{\{.*\}\}|[\d\s/+©↗.:]+|EN|GitHub ↗|LinkedIn ↗|Facebook ↗|.+@.+\..+|Website)$/;
  const needed = [...strings].filter(s => s && !ignore.test(s));
  return {missing: needed.filter(s => !(s in dict)), unused: Object.keys(dict).filter(k => !strings.has(k)), needed, dict};
}
if (process.argv[1]?.endsWith('i18n-check.mjs')) { const r = await audit(); console.log(JSON.stringify(r.missing, null, 1)); console.log('missing', r.missing.length, 'unused', r.unused.length); }
