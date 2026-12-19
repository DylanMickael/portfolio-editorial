import { test, expect } from '@playwright/test';
const pages = ['/', '/services/', '/services/site-web/', '/boutique/', '/boutique/relance-factures/', '/boutique/agents-ia/', '/realisations/ades/', '/a-propos/', '/contact/', '/paiement/', '/questions/', '/cgv/'];
for (const l of ['', '/en']) for (const p of pages) test(`renders ${l}${p} without error or overflow`, async ({ page }) => {
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.setViewportSize({ width: 390, height: 844 });
  const r = await page.goto(l + p); expect(r.status()).toBe(200);
  await expect(page.locator('h1')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});
test('order a guide end to end (API unreachable falls back to WhatsApp)', async ({ page }) => {
  await page.route('**/functions/v1/portfolio-api', r => r.abort());
  await page.goto('/boutique/nom-de-domaine-gratuit/');
  await page.getByRole('button', { name: 'Acheter' }).click();
  await expect(page).toHaveURL(/commande\/\?item=guide/);
  await page.getByLabel('Nom complet').fill('Hery Rakoto');
  await page.getByLabel('E-mail').fill('hery@example.com');
  await page.getByRole('radio', { name: 'Orange Money' }).click();
  await page.locator('#c-submit').click();
  await expect(page.locator('.err').first()).toBeVisible(); // consent boxes required
  await page.locator('input[name=terms]').check(); await page.locator('input[name=waiver]').check();
  await page.locator('#c-submit').click();
  await expect(page).toHaveURL(/ref=CMD-[0-9A-F]{6}/);
  const ref = await page.locator('#p-ref').textContent();
  await expect(page.locator('#p-rows')).toContainText('032 80 408 60');
  await expect(page.locator('#p-rows')).toContainText(/35\s000\sAr/); // 7 € launch price
  const wa = await page.locator('#p-wa').getAttribute('href');
  expect(decodeURIComponent(wa)).toContain(ref);
  await page.reload(); await expect(page.locator('#p-ref')).toHaveText(ref); // state survives reload
  await page.locator('#p-wa').click({ modifiers: [] }).catch(() => {});
  await expect(page.locator('#co-done')).toBeVisible();
});
test('group training is a request, not a payment', async ({ page }) => {
  await page.route('**/functions/v1/portfolio-api', r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }));
  await page.goto('/commande/?item=formation:agents-ia:1');
  await expect(page.locator('#c-pay')).toBeHidden();
  await page.getByLabel('Nom complet').fill('Fara'); await page.getByLabel('E-mail').fill('fara@example.com');
  await page.locator('input[name=terms]').check(); await page.locator('#c-submit').click();
  await expect(page.locator('#co-h')).toContainText('envoyée');
});
test('quote form prefilled from a pack', async ({ page }) => {
  await page.goto('/contact/?service=digital&pack=1');
  await expect(page.getByRole('radio', { name: 'Application métier' })).toHaveAttribute('aria-checked', 'true');
  await expect(page.locator('#packnote')).toBeVisible();
});
test('language switcher keeps the page', async ({ page }) => {
  await page.goto('/boutique/');
  await page.locator('.lang > button').click();
  await page.locator('.lang a[hreflang=en]').click();
  await expect(page).toHaveURL(/\/en\/boutique\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});
