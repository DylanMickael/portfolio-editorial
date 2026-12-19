// node scripts/icons.mjs : draws the favicon and the app icons from the header logo, public/brand/mark.svg.
// One brand mark everywhere (Dylan, 2026-12-19: the iPhone icon was still the old orange D on black).
// - assets/icon-180.png (Apple), icon-192.png, icon-512.png (manifest): opaque full-bleed orange, the dotted D of the
//   mark scaled down so it stays clear of the corners the phone rounds itself. No transparency: iOS paints it black.
// - public/favicon.svg: the mark itself (rounded square, same orange and ink). Simplified 5 × 5 dotted D were tried at
//   16 px on 2026-12-19: they read as an O; the mark's stepped corners keep it a D.
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';

const mark = readFileSync('public/brand/mark.svg', 'utf8');
const orange = mark.match(/<rect[^>]*fill="(#[0-9a-f]{6})"/i)[1];
const ink = mark.match(/<path fill="(#[0-9a-f]{6})"/i)[1];
const dots = mark.match(/<path fill="#[0-9a-f]{6}" d="([^"]+)"/i)[1];

// App icons: the mark's dots (they span 6 to 42 of the 48 grid) scaled to 72 % around the centre.
const scale = 0.72, shift = 24 * (1 - scale);
const appIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="${orange}"/><path fill="${ink}" transform="translate(${shift} ${shift}) scale(${scale})" d="${dots}"/></svg>`;

writeFileSync('public/favicon.svg', mark.endsWith('\n') ? mark : `${mark}\n`);

const browser = await chromium.launch();
for (const size of [180, 192, 512]) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(`<body style="margin:0">${appIcon.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body>`);
  await page.screenshot({ path: `assets/icon-${size}.png` });
  await page.close();
}
await browser.close();
console.log('public/favicon.svg, assets/icon-180.png, icon-192.png, icon-512.png');
