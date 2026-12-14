// T('français', 'English') returns the French text and records the pair.
// The build writes every pair to locales/en.json (key = French string), read by app.js for the language switch.
export const dict = {};
export const T = (fr, en) => { if (en !== undefined) dict[fr] = en; return fr; };

// E(fr) is the English of a string already translated, from this build or from locales/en.json.
import {readFileSync} from 'node:fs';
const base = JSON.parse(readFileSync(new URL('../locales/en.json', import.meta.url), 'utf8'));
export const E = fr => dict[fr] ?? base[fr] ?? fr;
