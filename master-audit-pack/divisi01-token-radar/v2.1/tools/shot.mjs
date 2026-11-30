// Screenshot tool (build-time only, not part of the graded program).
// Renders the built dashboard from an output directory at 1440x1100 and
// writes the three dossier images into this repo's screenshots/:
//   1-board.png  the board (cover image)
//   2-detail.png the rank-1 protocol's detail view
//   3-screen.png the priority screen, rule printed on the page
// Usage: node tools/shot.mjs <output-dir>
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire('/home/hatch/workspace/tools/screenshot-pipeline/package.json');
const { chromium } = require('playwright');
const here = fileURLToPath(new URL('..', import.meta.url));
const outDir = resolve(process.argv[2] || 'out');
const board = JSON.parse(readFileSync(join(outDir, 'board.json'), 'utf8'));
const topSlug = board.rows[0].slug;
const base = 'file://' + join(outDir, 'dashboard', 'index.html');

const browser = await chromium.launch({
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
async function shot(hash, file, selector) {
  await page.goto(base + hash, { waitUntil: 'load' });
  await page.waitForSelector(selector, { timeout: 15000 });
  await page.waitForTimeout(500);
  await page.screenshot({ path: join(here, 'screenshots', file) });
  console.log('wrote', file);
}
await shot('#/', '1-board.png', 'table tbody tr');
await shot('#/p/' + topSlug, '2-detail.png', '.panel .decomp');
await shot('#/screen', '3-screen.png', 'table tbody tr');
await browser.close();
