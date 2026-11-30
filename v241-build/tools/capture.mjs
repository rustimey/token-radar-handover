import { execFileSync } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const repo = join(here, '..');
const outDir = process.argv[2];
if (!outDir) { process.stderr.write('usage: node tools/capture.mjs <built-output-dir>\n'); process.exit(1); }
const CHROME = process.env.CHROME_BIN || join(process.env.HOME, 'workspace/makefun/token-radar-v23/scratch/pptr/chrome-headless-shell/linux-158.0.8127.88/chrome-headless-shell-linux64/chrome-headless-shell');
const board = JSON.parse(readFileSync(join(outDir, 'board.json'), 'utf8'));
const top = board.rows[0].slug;
const base = 'file://' + join(outDir, 'dashboard', 'index.html');
const shots = [
  ['01-board.png', base + '#board'],
  ['02-detail.png', base + '#detail/' + top],
  ['03-model.png', base + '#model'],
];
for (const [name, url] of shots) {
  const dest = join(repo, 'screenshots', name);
  execFileSync(CHROME, ['--headless', '--disable-gpu', '--no-sandbox', '--hide-scrollbars', '--window-size=1440,900', '--virtual-time-budget=8000', '--screenshot=' + dest, url], { stdio: 'inherit' });
  const b = readFileSync(dest);
  const w = b.readUInt32BE(16), h = b.readUInt32BE(20);
  process.stdout.write(name + ': ' + w + 'x' + h + ', ' + statSync(dest).size + ' bytes\n');
}
