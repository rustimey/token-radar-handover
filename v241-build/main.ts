// Launch Radar - entry point.
//
// Reads the sealed snapshot (--input <file|dir>, default /input), builds the
// board with the model that ships inside the dashboard itself
// (dashboard/00-model.js - one source of truth for the program and the page),
// writes board.json and data.js, copies dashboard/ and screenshots/ into the
// output (MAKEFUN_OUTPUT_DIR or --output, default /output), and writes
// dossier.json last with the kit's buildDossier. Two runs on the same
// snapshot write the same bytes: no clocks, no randomness, every ordering
// is sorted or follows the snapshot's own order.

import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildBoard } from './dashboard/00-model.js';
import { buildDossier } from './vendor/makefun-board.ts';

const here = fileURLToPath(new URL('.', import.meta.url));

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const eq = process.argv.find((a) => a.startsWith(`--${name}=`));
  return eq ? eq.slice(name.length + 3) : fallback;
}

const inputArg = arg('input', '/input');
const inputFile = statSync(inputArg).isDirectory() ? join(inputArg, 'snapshot.json') : inputArg;
if (!existsSync(inputFile)) {
  process.stderr.write(`launch radar: no snapshot at ${inputFile}\n`);
  process.exit(1);
}
const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const snapshot = JSON.parse(readFileSync(inputFile, 'utf8'));

const built = buildBoard(snapshot);

// Fail loudly rather than hand in a board the gate would refuse.
if (built.meta.watchlist_covered !== built.meta.watchlist_total) {
  throw new Error(`watchlist coverage ${built.meta.watchlist_covered}/${built.meta.watchlist_total}`);
}
const seen = new Set<string>();
let prevValue = Number.POSITIVE_INFINITY;
for (const r of built.rows) {
  if (seen.has(r.slug)) throw new Error(`duplicate slug ${r.slug}`);
  seen.add(r.slug);
  if (!(r.implied_value_usd >= 1)) throw new Error(`non-positive value for ${r.slug}`);
  if (r.implied_value_usd > prevValue) throw new Error(`value rises at rank ${r.rank}`);
  prevValue = r.implied_value_usd;
  if (r.rank !== seen.size) throw new Error(`rank gap at ${r.slug}`);
  if (r.farm_steps.length < 3 || r.farm_steps.length > 12) throw new Error(`farm step count for ${r.slug}`);
  for (const s of r.farm_steps) {
    const n = s.trim().length;
    if (n < 20 || n > 600) throw new Error(`farm step of ${n} chars for ${r.slug}`);
  }
}
if (built.rows.length < 100 || built.rows.length > 4000) throw new Error(`row count ${built.rows.length}`);

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'board.json'), JSON.stringify({ rows: built.rows }) + '\n');
const payload = { meta: built.meta, proof: built.proof, rows: built.rows, screened: built.screened, peers: built.peers };
writeFileSync(join(out, 'data.js'), 'window.RADAR_DATA = ' + JSON.stringify(payload) + ';\n');

function copyTree(src: string, dst: string): void {
  mkdirSync(dst, { recursive: true });
  for (const name of readdirSync(src).sort()) {
    const s = join(src, name), d = join(dst, name);
    if (statSync(s).isDirectory()) copyTree(s, d);
    else copyFileSync(s, d);
  }
}
copyTree(join(here, 'dashboard'), join(out, 'dashboard'));
copyTree(join(here, 'screenshots'), join(out, 'screenshots'));
const dossier = buildDossier(out, { text_max_bytes: 65536 });
if (typeof dossier === 'string' || dossier instanceof Uint8Array) writeFileSync(join(out, 'dossier.json'), dossier);
process.stdout.write(`launch radar: ${built.rows.length} rows, ${built.screened.length} screened out, watchlist ${built.meta.watchlist_covered}/${built.meta.watchlist_total}, proof median error x${built.proof.cv.medianErr.toFixed(2)} over ${built.proof.cv.n} traded peers\n`);
