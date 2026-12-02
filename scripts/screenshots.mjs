// Screenshots of key pages at key viewports for self-review.
// Usage: npm run preview (other terminal) → npm run shots -- [baseUrl] [paths...]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const [base = 'http://localhost:4321', ...paths] = process.argv.slice(2);
const pages = paths.length ? paths : ['/'];
const viewports = [
  { name: 'm375', width: 375, height: 812, deviceScaleFactor: 2 },
  { name: 'd1440', width: 1440, height: 900, deviceScaleFactor: 1 },
];
mkdirSync('screenshots', { recursive: true });
const browser = await chromium.launch();
for (const vp of viewports) {
  const ctx = await browser.newContext({
    viewport: vp,
    deviceScaleFactor: vp.deviceScaleFactor,
    reducedMotion: 'reduce',
  });
  const page = await ctx.newPage();
  for (const p of pages) {
    await page.goto(base + p, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.documentElement.classList.add('shot'));
    // scroll through the page so lazy images load
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(300);
    const file = `screenshots/${(p.replace(/\W+/g, '_') || 'home').replace(/^_|_$/g, '') || 'home'}-${vp.name}.png`;
    await page.screenshot({ path: file, fullPage: !p.includes('/hero/') });
    console.log(file);
  }
  await ctx.close();
}
await browser.close();
