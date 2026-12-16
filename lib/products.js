// The shop: formations, guides and automation templates as one list of products.
import { FORMATIONS, FORMATION_PACKS, GUIDES, TEMPLATES, eurFromAr, arFromEur } from '../content/data.mjs';
import { fill } from './format';

export function products(t, cat) {
  const sh = t.shop, fo = t.formations;
  return [
    ...FORMATIONS.map(f => ({ kind: 'formation', slug: f.slug, glow: f.glow, img: `/assets/cover-${f.slug}.webp`, name: fo.items[f.slug].name, text: fo.items[f.slug].promise, kicker: `${sh.formationKind} · ${fill(fo.hours, { n: f.hours })}`, from: [eurFromAr(FORMATION_PACKS[0]), FORMATION_PACKS[0]] })),
    ...GUIDES.map(g => ({ kind: 'guide', slug: g.slug, glow: g.glow, img: g.cover, name: sh.guides[g.slug].name, text: sh.guides[g.slug].description, kicker: `${sh.guideKind} · ${fill(sh.pagesLabel, { n: g.pages })}`, from: [g.price, arFromEur(g.price)], was: g.was })),
    ...TEMPLATES.map(x => { const c = cat.find(c => c.slug === x.slug); return { kind: 'template', slug: x.slug, glow: x.glow, shot: x.shot, name: c.short, text: c.result, kicker: sh.templateKind, from: [x.price[0], arFromEur(x.price[0])] }; }),
  ];
}
