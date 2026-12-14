// Lists every French string of the page that has no English entry, and entries no longer used.
import {readFile} from 'node:fs/promises';
export async function audit() {
  const {pages} = await import('./pages.mjs');
  const files = await Promise.all(pages.map(p => readFile('dist/' + (p.path === '' || p.path.endsWith('/') ? p.path + 'index.html' : p.path), 'utf8')));
  const html = files.join('\n').replace(/<(script|style|title)\b[\s\S]*?<\/\1>/g, '');
  const decode = s => s.replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ');
  const strings = new Set();
  for (const m of html.matchAll(/>([^<]+)</g)) strings.add(decode(m[1]).trim());
  for (const m of html.matchAll(/\s(?:alt|aria-label|placeholder)="([^"]+)"/g)) strings.add(decode(m[1]));
  for (const m of html.matchAll(/<meta name="description" content="([^"]+)"/g)) strings.add(decode(m[1]));
  const js = (await Promise.all(['app.js', 'chat.js'].map(f => readFile(f, 'utf8')))).join('\n');
  for (const m of js.matchAll(/\bt\('([^']+)'\)/g)) strings.add(m[1]);
  for (const m of js.matchAll(/\bt\((?:[^'()]|\([^()]*\))*\?'([^']+)':'([^']+)'\)/g)) { strings.add(m[1]); strings.add(m[2]); }
  for (const block of [js.match(/packNames=\{[\s\S]*?\};/)?.[0], js.match(/stepNames=\[[^\]]+\]/)?.[0]]) for (const m of (block || '').matchAll(/'([^']+)'/g)) strings.add(m[1]);
  for (const m of html.matchAll(/data-cursor="([^"]+)"/g)) strings.add(m[1]);
  for (const m of js.matchAll(/\['([^']+)', (?:site|tool|flow|voice)\]/g)) strings.add(m[1]);
  for (const s of ['Ouvrir le menu', 'Fermer le menu', 'Vous', 'Assistant']) strings.add(s);
  // Chat: quick replies (label, question) and messages stored by key.
  for (const m of js.matchAll(/\['([^']+)', '([^'@]+|@[^']+)'\]/g)) if (!/^(site|tool|flow|voice)$/.test(m[2])) { strings.add(m[1]); if (!m[2].startsWith('@')) strings.add(m[2]); }
  for (const m of js.matchAll(/(?:key: |\? |: )'([^']{12,})'/g)) if (/[ ]/.test(m[1]) && /[a-zé]/.test(m[1]) && !/^(\(|inset|bottom|top|clamp|-\d|\[)|[{=]/.test(m[1])) strings.add(m[1]);
  const dict = JSON.parse(await readFile('locales/en.json', 'utf8'));
  const ignore = /^(\{\{.*\}\}|[\d\s/+©↗.:]+|[\d\s\u00a0\u202f]+ Ar|[\d\s\u00a0\u202f]+ €|EN|GitHub ↗|LinkedIn ↗|Facebook ↗|.+@.+\..+|Website|[\w-]+\.(?:com|org)|fr|en|Passer en français)$/;
  const needed = [...strings].filter(s => s && !ignore.test(s));
  return {missing: needed.filter(s => !(s in dict)), unused: Object.keys(dict).filter(k => !strings.has(k)), needed, dict};
}
if (process.argv[1]?.endsWith('i18n-check.mjs')) { const r = await audit(); console.log(JSON.stringify(r.missing, null, 1)); console.log('missing', r.missing.length, 'unused', r.unused.length); }
// `node scripts/i18n-check.mjs --prune` drops the entries no page, script or message uses any more.
if (process.argv[1]?.endsWith('i18n-check.mjs') && process.argv.includes('--prune')) {
  const {writeFile} = await import('node:fs/promises'); const r = await audit();
  const keep = Object.fromEntries(Object.entries(r.dict).filter(([k]) => !r.unused.includes(k)));
  await writeFile('locales/en.json', JSON.stringify(keep, null, 1) + '\n'); console.log('kept', Object.keys(keep).length);
}
