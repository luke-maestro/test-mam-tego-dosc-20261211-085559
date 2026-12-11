import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const adres = pathToFileURL(path.resolve('public/index.html')).href;

test.describe('strona Dziennika biegów', () => {
  test('otwiera się z ciemnym tłem i polami wpisu biegu', async ({ page }) => {
    await page.goto(adres);

    await expect(page.getByRole('heading', { name: 'Dziennik biegów', level: 1 })).toBeVisible();
    await expect(page.getByLabel('Data')).toBeVisible();
    await expect(page.getByLabel('Dystans (km)')).toBeVisible();
    await expect(page.getByLabel('Czas (mm:ss lub g:mm:ss)')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Zapisz bieg' })).toBeVisible();

    const tlo = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    const [r, g, b] = tlo.match(/\d+/g).map(Number);
    expect(r + g + b).toBeLessThan(150);
  });

  test('nie przewija się w poziomie', async ({ page }) => {
    await page.goto(adres);

    const nadmiar = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(nadmiar).toBeLessThanOrEqual(0);
  });
});
