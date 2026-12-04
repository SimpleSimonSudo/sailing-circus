// Hero-only screenshots across many viewports (title vs. ring-artist check).
// Usage: npm run preview → node scripts/hero-shots.mjs [baseUrl] [prefix]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const [base = 'http://localhost:4321', prefix = 'hero'] = process.argv.slice(2);
const viewports = [
  { name: 'm360x640', width: 360, height: 640, deviceScaleFactor: 2 },
  { name: 'm375x812', width: 375, height: 812, deviceScaleFactor: 2 },
  { name: 'm430x932', width: 430, height: 932, deviceScaleFactor: 2 },
  { name: 't768x1024', width: 768, height: 1024, deviceScaleFactor: 1 },
  { name: 'd1280x720', width: 1280, height: 720, deviceScaleFactor: 1 },
  { name: 'd1440x900', width: 1440, height: 900, deviceScaleFactor: 1 },
  { name: 'd1920x1080', width: 1920, height: 1080, deviceScaleFactor: 1 },
  { name: 'd2560x1440', width: 2560, height: 1440, deviceScaleFactor: 1 },
];
mkdirSync('screenshots', { recursive: true });
const browser = await chromium.launch();
for (const vp of viewports) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: vp.deviceScaleFactor, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.documentElement.classList.add('shot'));
  await page.waitForTimeout(300);
  // Ring top ≈ 47.6 % of image height (HeroBild_Close_4k). Map through object-fit: cover
  // + object-position, then apply the Ken Burns end state (scale 1.07 about 60 %, −1 % y).
  const m = await page.evaluate(() => {
    const img = document.querySelector('.hero__img');
    const r = img.getBoundingClientRect();
    const [, py] = getComputedStyle(img).objectPosition.split(' ').map(parseFloat);
    const s = Math.max(r.width / img.naturalWidth, r.height / img.naturalHeight);
    const h = img.naturalHeight * s;
    const ringStatic = r.top + (r.height - h) * (py / 100) + 0.476 * h;
    const o = r.top + 0.6 * r.height;
    const ringKen = o + (ringStatic - o) * 1.07 - 0.01 * 1.07 * r.height;
    const t = document.querySelector('.hero__title').getBoundingClientRect();
    return { titleBottom: Math.round(t.bottom), ring: Math.round(Math.min(ringStatic, ringKen)) };
  });
  console.log(vp.name.padEnd(11), 'title bottom', m.titleBottom, '· ring top', m.ring, '· gap', m.ring - m.titleBottom);
  const file = `screenshots/${prefix}-${vp.name}.png`;
  await page.screenshot({ path: file });
}
await browser.close();
