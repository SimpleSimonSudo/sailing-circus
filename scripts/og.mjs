// Renders the Open Graph cards (/design/og/*) to public/og/*.jpg
// Usage: npm run dev (the /design pages are not in the production build) → node scripts/og.mjs http://localhost:4321
import { chromium } from 'playwright';
const base = process.argv[2] ?? 'http://localhost:4321';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const name of ['og-home', 'og-partner', 'og-home-de', 'og-partner-de']) {
  await page.goto(`${base}/design/og/${name}/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: `public/og/${name}.jpg`,
    type: 'jpeg',
    quality: 86,
    clip: { x: 0, y: 0, width: 1200, height: 630 },
  });
  console.log(`public/og/${name}.jpg`);
}
await browser.close();
