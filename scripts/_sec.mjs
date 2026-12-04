import { chromium } from 'playwright';
const [url, out, ...sels] = process.argv.slice(2);
const b = await chromium.launch();
const p = await (
  await b.newContext({
    viewport: { width: 375, height: 812 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  })
).newPage();
await p.goto(url, { waitUntil: 'networkidle' });
await p.evaluate(() => document.documentElement.classList.add('shot'));
let i = 0;
for (const s of sels) {
  if (s !== 'top') {
    await p.locator(s).first().scrollIntoViewIfNeeded();
    await p.evaluate(() => window.scrollBy(0, -60));
  }
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${out}-${i++}.png` });
}
await b.close();
