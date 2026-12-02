// Creates web working copies of the original images.
//
// - Originals in Sailing_Circus_Pics/ (and media embedded in the partnership
//   .pptx) are only READ, never modified.
// - Copies are DOWNSCALED to max. 2560 px on the long edge (never upscaled),
//   re-encoded as high-quality JPEG (Astro generates AVIF/WebP + srcset later).
// - Run: npm run images   (requires the originals to be present locally)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import sharp from 'sharp';

const ROOT = new URL('..', import.meta.url).pathname;
const PICS = join(ROOT, 'Sailing_Circus_Pics');
const PPTX = join(ROOT, 'Sailing Circus - Partnership Proposal.pptx');
const OUT = join(ROOT, 'src/assets/images');
const MAX = 2560;

// target (relative to OUT)  ->  source
// "pptx:imageN.ext" = media embedded in the partnership presentation
const MAP = {
  // --- AI concept visuals (marked "AI" in the presentation) ---
  'ai/boats-aerial-ring.jpg':
    'STILLS/magnific__image-type-cinematic-film-photographysubjectextrem__72192.png',
  'ai/boats-aerial-ring-wide.jpg':
    'STILLS/magnific__rotate-the-camera-to-the-front-wide-shot-far-away-__72193.png',
  'ai/jugglers-on-bows.jpg': 'STILLS/magnific_po_LwmlReoswO.png',
  'ai/jugglers-on-bows-alt.jpg':
    'STILLS/magnific_image-type-cinematic-film-photography_iG1R1093uK.png',
  'ai/clown-fisheye-fist.jpg': 'STILLS/magnific_image-type-cinematic-film-still_BhiGhIwoQR.png',
  'ai/clown-pointing-deck.jpg': 'STILLS/magnific_image-type-cinematic-film-still_lJh57eRgv9.png',
  'ai/clown-handshake-harbour.jpg':
    'STILLS/magnific_image-type-cinematic-film-still_lJh5Yeugv9.png',
  'ai/clown-underwater-fish.jpg':
    'STILLS/magnific__image-type-cinematic-underwater-film-photographysu__72196.png',
  'ai/clown-underwater-juggling.jpg': 'STILLS/magnific_cam_lJh5dTegv9.png',
  'ai/clowns-torch-night.jpg': 'STILLS/magnific_camera-lens-shot_nVg6dLtYQD.png',
  'ai/hippie-boat-yachts.jpg':
    'STILLS/magnific__image-type-cinematic-film-photographysubject-a-sta__72197.png',
  'ai/clowns-dinghy-beach.jpg':
    'STILLS/magnific_image-type-cinematic-film-photography_O6QjwaIynm.png',
  'ai/acro-sup-sailboat.jpg': 'STILLS/AcroyogaOnSurfboat.png',
  'ai/fire-torch-sup.jpg': 'STILLS/FireOnSurfboat.png',
  'ai/cinema-screening.jpg': 'STILLS/Cinema.png',

  // --- Real photos ---
  'real/fire-hoop-portrait.jpg': 'STILLS/2024_1101_02140700.jpg',
  'real/fire-hoop-from-above.jpg': 'STILLS/260105_MS_Vale_Hannah_ForestShoot-39-3.jpg',
  'real/juggling-camp.jpg': 'STILLS/DSCF3044.jpg',
  'real/acro-human-tower.jpg': 'STILLS/DSCF3058.jpg',
  'real/acro-shoulder-stand-sails.jpg': 'STILLS/DSCF3077.jpg',
  'real/fire-circle-camera.jpg': 'STILLS/DSCF8727.jpg',
  'real/fire-smoke-night.jpg': 'STILLS/L1330660.jpg',
  'real/fire-hands-water.jpg': 'pptx:image32.jpg',

  // --- Crew ---
  'crew/manuel-schneider.jpg': 'CrewPics/261102_MS_Profilbild_LR-4.jpg',
  'crew/valeria-alegria.jpg': 'CrewPics/Valeria.jpg',
  'crew/valeria-alegria-stage.jpg': 'CrewPics/3G6A2989.jpg',
  'crew/johy.jpg': 'CrewPics/Johy.jpg',
  'crew/laura.jpg': 'CrewPics/Laura_1.jpeg',
  'crew/simon.jpg': 'CrewPics/Simon.jpg',
  'crew/unnamed-sunset-selfie.jpg': 'CrewPics/WhatsApp Image 2026-11-30 at 16.55.10.jpeg',

  // --- Our work (stills from the presentation) ---
  'work/ignis-1-fire-mirror.jpg': 'pptx:image5.jpg',
  'work/ignis-2-face.jpg': 'pptx:image10.jpg',
  'work/ignis-3-torches.jpg': 'pptx:image12.jpg',
  'work/ignis-4-clouds.jpg': 'pptx:image9.jpg',
  'work/kindling-1-forest.jpg': 'pptx:image28.jpg',
  'work/kindling-2-hair.jpg': 'pptx:image25.jpg',
  'work/kindling-3-lake.jpg': 'STILLS/Still 2026-06-24 231645_1.69.1.jpg',
  'work/kindling-4-paint.jpg': 'pptx:image30.jpg',
  'work/kindling-5-fire.jpg': 'pptx:image24.jpg',
  'work/showreel-2026.jpg': 'pptx:image29.jpg',
};

let pptxDir = null;
function fromPptx(name) {
  if (!pptxDir) {
    if (!existsSync(PPTX)) throw new Error(`Missing ${PPTX}`);
    pptxDir = mkdtempSync(join(tmpdir(), 'sc-pptx-'));
    execFileSync('unzip', ['-q', '-o', PPTX, 'ppt/media/*', '-d', pptxDir]);
  }
  return join(pptxDir, 'ppt/media', name);
}

let done = 0;
for (const [target, source] of Object.entries(MAP)) {
  const src = source.startsWith('pptx:') ? fromPptx(source.slice(5)) : join(PICS, source);
  const dest = join(OUT, target);
  if (!existsSync(src)) {
    console.warn(`! missing source: ${source}`);
    continue;
  }
  mkdirSync(dirname(dest), { recursive: true });
  const meta = await sharp(src).metadata();
  const info = await sharp(src)
    .rotate() // honour EXIF orientation
    .resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .withIccProfile('srgb')
    .toFile(dest);
  done++;
  console.log(`${target.padEnd(42)} ${meta.width}x${meta.height} -> ${info.width}x${info.height}`);
}
if (pptxDir) rmSync(pptxDir, { recursive: true, force: true });
console.log(`\n${done} working copies written to src/assets/images/`);
