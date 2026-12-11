import { defineConfig } from '@playwright/test';

// Strona jest statyczna i nie słucha na porcie: testy otwierają public/index.html
// wprost z dysku (adres file://), w Chromium, w dwóch rozdzielczościach.
export default defineConfig({
  testDir: './tests',
  reporter: 'list',
  use: { browserName: 'chromium' },
  projects: [
    { name: 'komputer', use: { viewport: { width: 1280, height: 800 } } },
    { name: 'telefon', use: { viewport: { width: 390, height: 844 }, hasTouch: true } },
  ],
});
