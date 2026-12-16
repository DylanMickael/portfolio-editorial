// Content per locale. French lives at the root, other locales under /<locale>/.
import fr from '../content/fr.mjs';
import en from '../content/en.mjs';
import catFr from '../content/catalogue.fr.mjs';
import catEn from '../content/catalogue.en.mjs';

export { LOCALES } from '../content/data.mjs';
export * from './format';

const content = { fr: { t: fr, cat: catFr }, en: { t: en, cat: catEn } };

/** Texts and automation catalogue for a locale. */
export const load = l => content[l];
