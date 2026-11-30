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
import RadarModel from './dashboard/00-model.js';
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

const built = RadarModel.buildBoard(snapshot);

// Fail loudly rather than hand in a board the gate would refuse.
const watch = new Set<string>(snapshot.watchlist as string[]);
const seen = new Set<string>();
for (const r of built.rows) {
  if (seen.has(r.slug)) throw new Error(`duplicate slug ${r.slug}`);
  seen.add(r.slug);
  if (!(r.implied_value_usd >= 1)) throw new Error(`non-positive value for ${r.slug}`);
  for (const s of r.farm_steps) {
    const n = s.trim().length;
    if (n < 20 || n > 600) throw new Error(`farm step of ${n} chars for ${r.slug}`);
  }
}
for (const slug of watch) if (!seen.has(slug)) throw new Error(`watchlist slug missing: ${slug}`);
if (built.rows.length < 100 || built.rows.length > 4000) throw new Error(`row count ${built.rows.length}`);

mkdirSync(out, { recursive: true });
const boardRows = built.rows.map((r: any) => ({
  slug: r.slug, name: r.name, rank: r.rank, implied_value_usd: r.implied_value_usd,
  implied_low: r.implied_low, implied_high: r.implied_high, tvl_usd: r.tvl_usd,
  category: r.category, risk_score: r.risk_score, risk_band: r.risk_band, farm_steps: r.farm_steps,
}));
writeFileSync(join(out, 'board.json'), JSON.stringify({ rows: boardRows }) + '\n');
const payload = { meta: built.meta, proof: built.proof, rows: built.rows, screened: built.screened, tradedPts: built.tradedPts };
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
writeFileSync(join(out, 'dossier.json'), buildDossier(out, { text_max_bytes: 65536 }));
process.stdout.write(`launch radar: ${built.rows.length} rows, ${built.screened.length} screened out, proof median error x${built.proof.medianErr.toFixed(2)} over ${built.proof.n} traded\n`);
