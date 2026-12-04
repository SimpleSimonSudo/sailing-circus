// Removes the internal /design/ pages (design review, OG templates) from the
// production build. They stay available in `npm run dev`.
import { rmSync } from 'node:fs';
rmSync('dist/design', { recursive: true, force: true });
console.log('removed dist/design');
