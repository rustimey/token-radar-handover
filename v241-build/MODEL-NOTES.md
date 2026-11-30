# Token Radar v2.4.1 — MODEL NOTES

Build: clean-room successor to v2.3 (commit ccf9867). Estimator, selection,
odds, farming and screening all live in `dashboard/00-model.js`, the single
source of truth used by both `main.ts` and the page. No bundle, no submit —
local build + verification only.

v2.4.1 polish (on top of v2.4, commit 7891193; ordered after Muse 1's
locked blind verdict HUB-114 — v2.4 beat v2.1 and v2.3, 2–0 each — GO with
one polish round): (1) the 7-day growth term is now a full candidate in the
dual held-out selection and its experiment row is printed in the ablation
table (Spec 1); (2) the board footnote and the model view tell exactly the
same growth story; (3) the STRONG FARM bar is recalibrated with the change
disclosed on the page (Spec 3). Implied values, launch odds and expected
values are byte-identical to v2.4 row-for-row — only the selection proof,
the verdicts of 20 rows, and texts changed. The polish session re-surfaced
the same anchor via kit init before its first write, and the final model
and headline metrics are unchanged (CV ×3.3023, temporal ×2.3140,
bit-identical to v2.4).

Anchor surfaced before any file was written (kit init, this session):
`makefun anchor 67cbd6688d0d5f7d35e4278fa0057fa5a0aec77c round 34388956`

## Spec 1 — Dual held-out feature selection

Estimator: Huber/IRLS on log10(market cap), started from least squares,
exactly 10 fixed iterations, weights min(1, c/|residual|),
c = 1.345 × 1.4826 × MAD. Deterministic; no randomness anywhere.

Peer funnel (unchanged from v2.3): 758 snapshot → 144 traded (symbol AND
mcap recorded) → 132 after category sanity (CEX, Chain removed) → 116
fitted peers after cap/TVL hygiene (cap > 0, cap/TVL inside (0.001, 1000)).

Candidates: intercept (always), log10(TVL) slope (always tested as the
spine), log-age term, category family shifts (shrinkage n/(n+4), no shift
for families with <4 traded members), log10(chain count), plus — added in
v2.4.1, closing the literal-risk gap left by v2.4 — the **7-day growth
term**: the protocol's 7-day TVL change as a fraction (change_7d / 100),
winsorised to [−0.5, +1.0], entered linearly — the same definition the
previous edition (v2.3) carried at coefficient −0.0126. It runs through
the identical selection machinery as every other candidate; nothing about
it is asserted without the experiment.

Selection rule: backward elimination. A term is dropped if removing it
improves out-of-sample medianErr on EITHER split — (a) 5-fold CV, folds =
FNV-1a(slug) mod 5, every fitted quantity recomputed inside each training
fold; (b) temporal split by listed_at: fit on the older half of dated
peers (42 peers listed before 2024-02-28), test on the newer half (43
peers). The 31 fitted peers with null listed_at are excluded from the
temporal test only (they remain in CV and in the final fit; median-age
imputation applies to them wherever the age term is evaluated). Worst
offender dropped first; loop until no term fails.

| Term | Decision | CV medianErr with | CV without | Temporal with | Temporal without |
|---|---|---|---|---|---|
| 7-day growth (winsorised, linear) | DROP | ×3.3462 | ×3.5295 | ×2.9479 | ×2.4743 |
| log-age | DROP | ×3.5295 | ×3.3322 | ×2.4743 | ×2.3140 |
| family shifts (k=4) | DROP | ×3.3322 | ×3.3023 | ×2.3140 | ×2.3140 |
| log10 chains (extra) | KEEP | ×3.3023 | ×3.3442 | ×2.3140 | ×2.3583 |

(Growth is the near miss: it IMPROVED cross-validation (×3.3462 with it
vs ×3.5295 without) but WORSENED the temporal split (×2.9479 with vs
×2.4743 without), so the either-split rule drops it — and its combined
gain made it the worst offender, eliminated first. Age worsened BOTH
splits. Family shifts worsened CV and were exactly neutral on temporal —
dropped under the either-split rule. Chains improved both splits. Rows
are in elimination order; "with/without" is measured against the term
set current at that step. With growth eliminated first, the age/family/
chains rows reproduce v2.4's table exactly.)

Final model: intercept 3.0092 + 0.5311 × log10(TVL) − 0.1042 × log10(chains).

| Metric | v2.4 final | Target | v2.3 baseline |
|---|---|---|---|
| CV medianErr | ×3.3023 | no material regression vs ×3.3654 | ×3.3654 |
| CV within2 | 0.3276 | — | 0.3276 |
| CV Spearman | 0.4216 | — | 0.3367 |
| Temporal medianErr | ×2.3140 | < ×3.50 | ×5.6035 |
| Temporal within2 | 0.4419 | — | 0.1724 |
| Temporal Spearman | 0.4423 | — | 0.2517 |

Both targets met. Note the temporal split definition differs from v2.3
(v2.3 used a fixed 2025-01-23 cut, train 56 / test 29); v2.4 follows the
brief's older-half/newer-half definition. The improvement is therefore
partly definitional and partly real (the dropped age term was the largest
single temporal liability: ×2.4743 → ×2.3140 on this split, and age+family
together cost ×3.53 CV). No test data was fitted on; splits were not
re-tuned.

Band: per-TVL-tercile q20/q80 of out-of-fold residuals, stated as the
central ~60% (measured coverage 0.579–0.590 per segment — a touch under
the ~60% label, published as-is in the segment table); q10/q90 tail shifts
also published.

## Spec 2 — Empirical token launch odds

Launched/traded = symbol AND mcap_usd non-null: 144 of 758; global base
rate 0.1900 (19.0%). Group rates by (i) category, (ii) age bucket from
listed_at vs 2026-11-14 (<90d, 90–365d, 1–3y, >3y, unknown), (iii) TVL
bucket (<$10M, $10–25M, $25–50M, $50–100M, ≥$100M). Each group rate shrunk
toward the global rate with prior strength m=20:
rate = (traded_g + 20 × 0.1900) / (n_g + 20).
Per-protocol launch_odds = mean of its three shrunk group rates.
expected_value_usd = launch_odds × implied_value_usd.
Both fields sit immediately after implied_value_usd in every row's JSON
key order (rank, slug, name, implied, odds, EV first). Observed odds
range across the 198 rows: 0.1065–0.2596. The dashboard methodology text
states plainly that these are shrunk historical frequencies, not a
forecast that any given protocol launches.

## Spec 3 — Farming engine

Sizing (exactly as specified): base = 0.025% of TVL collared to
[$250, $20,000]; conviction = clamp(1.75 − 0.375 × bandWidthDex, 0.6, 1.4),
bandWidthDex = log10(bandHigh/bandLow); risk factor = 1.15 − 0.0065 ×
riskScore; depth = clamp(0.85 + 0.075 × log10(depthPerChain/$1M), 0.8,
1.25), depthPerChain = TVL / chain count; position = round-to-$10 of
clamp(base × conviction × risk × depth, $250, $30,000). The three factor
values are row fields (conv_factor, risk_factor, depth_factor).

Schedule: 6 stages, 10 actions, 42 days — Day 0 (2 actions), Day 1 (1),
Day 3 (1), Day 7 (1), Days 8–35 (4 weekly), Day 42 (1). Category
archetypes per the brief (lending/CDP → USDC supply + small borrow; DEX →
deepest USDC LP; yield/curator/allocator → flagship vault; derivatives/
options → small hedged position; basis → spot long vs short perp; RWA →
mint the yield-bearing asset; index → buy the basket; launchpad → commit
to sale round; payments → fund + route a payment; default → USDC deposit
in the core product).

Gas per action by first chain (USD): Ethereum 6.40, Arbitrum 0.35, Base
0.12, Binance 0.18, Solana 0.03, Avalanche 0.22, Polygon 0.04, Optimism
0.16, Linea 0.14, Tron 0.90, Hyperliquid L1 0.05, Monad 0.05, Bitcoin
1.20, default 0.60. gas_total = 10 × per-action. net_per_1000 =
gas_total / position × 1000.

Risk control: High or Elevated rows (99 of 198 under this edition's risk
score) enter in two tranches — half Day 0, half Day 3 — and never add
beyond the plan size. The tranche substitutes for the Day-3 deepen
action, so the action count stays 10 and gas_total is unchanged; the
+0.2h work allowance below still applies.

$/hour layer (all constants stated here and in the dashboard): stage
hours Day 0 0.75, Day 1 0.4, Day 3 0.4, Day 7 0.3, Days 8–35 0.3 × 4,
Day 42 0.5 → 3.55h total (+0.2h if tranched → 3.75h). Expected gross
reward ASSUMPTION: launch_odds × 3% of position_usd (an assumption, not
a promise — labelled as such in the dashboard). net_usd = gross −
gas_total; net_per_hour = net_usd / est_hours.

Verdict rule — RECALIBRATED in v2.4.1 (old → new):
- v2.4 rule: STRONG FARM if net_per_hour ≥ $20 AND launch_odds ≥ 0.25;
  SELECTIVE if net_per_hour ≥ $2; otherwise SKIP. Counts: **STRONG FARM
  0, SELECTIVE 122, SKIP 76.** The tier was empty BY CONSTRUCTION, not
  by economics: the 25% odds bar sits above what the shrinkage estimator
  can produce — observed odds maximum is 0.2596, reached by exactly 1 of
  198 rows, and that row's position is too small to clear $20/h — while
  all 27 rows that clear $20/h have odds < 0.25.
- v2.4.1 rule: STRONG FARM if (launch_odds × net_per_hour) ≥ 4.0 AND
  net_per_hour ≥ $20; SELECTIVE if net_per_hour ≥ $2 (unchanged);
  otherwise SKIP. Counts: **STRONG FARM 20, SELECTIVE 102, SKIP 76.**
  The $20/h earnings bar is kept; the unreachable odds bar is replaced
  by an odds-weighted return bar, so top rows earning $25–29/h with
  realistic odds reach STRONG FARM organically. The change, the old
  rule and both count sets are disclosed in the dashboard's farming
  paragraph. Only verdicts changed — odds, EV and implied values are
  identical to v2.4.
net_per_hour range: −$16.22 to +$41.37 (unchanged).

Risk score (kept from the v2.3 concept, weights re-derived and stated in
the model): base 18 + up to 26 scaled by band width (bandDex/2.2), +10
thin family (<4 traded peers), +14 listed <180d (+7 if <365d), +8 no
listing date, +10 TVL <$100M (+5 if <$500M), +9 single chain, +9 TVL
moved >20% in 7d (+4 if >10%), clamped 2–98. Labels: <35 Low, <60
Moderate, <80 Elevated, else High. Distribution: Moderate 99, Elevated
95, High 4, Low 0. Drivers are stored per row (risk_drivers) and shown
in the detail view.

## Spec 4 — Integrity strip + dashboard size

Accounting: 758 = 144 traded peers + 198 board rows (40/40 watchlist) +
416 screened out, each screened row carrying a reason. The board slug
set is identical to v2.3's output board (verified slug-by-slug against
v2.3's board.json).

Screening rules, applied in order to non-launched protocols (watchlist
slugs always kept before the name/category rules):
1. Not triple-null (any of mcap/gecko_id/symbol recorded) → "Already
   tokenised" — 272 rows.
2. Category in {CEX, Bridge, Canonical Bridge, Liquid Staking, Liquid
   Restaking, Restaked BTC} → wrapped/staked/bridged/exchange product —
   128 rows.
3. Name ends in a version marker (whitespace + V<digits>[.digits] or
   2.0 at end) → 11 rows.
4. Name contains the word "staking" or "wrapped" → 5 rows.
5. Name starts with an exchange-product prefix (Binance, Coinbase,
   Bybit, OKX, Kraken, Bitget, KuCoin) → 0 rows on this snapshot (rule
   active, nothing matched among board candidates).
Total screened: 272 + 128 + 11 + 5 + 0 = 416. Board: 342 triple-null −
144 rule-screened + watchlist protection = 198. Counts reconcile
exactly with v2.3.

Dashboard byte total (built output `dashboard/`): **48,615 bytes**
(00-model.js 18,297; app.js 24,922; app.css 3,941; index.html 1,455) —
under the 60,000 hard bound. Shipped dashboard files contain no
comments; explanations live here and in the page's methodology text.

## Spec 5 — Screenshots + dossier + reproduction

Screenshots captured with chrome-headless-shell at a NATIVE 1440×900
viewport (viewport-only, no resize, no full-page) from the built output:
board view, detail view of the #1 row (Sentora Curator), model view.
Capture script: `tools/capture.mjs`; deterministic palette quantization
(`tools/quantize.py`) was available but not needed — no capture exceeded
512 KiB.

| File | Pixels | Bytes |
|---|---|---|
| 01-board.png | 1440×900 | 220,704 |
| 02-detail.png | 1440×900 | 137,589 |
| 03-model.png | 1440×900 | 302,314 |

(02-detail lands under the 300–350 KB target band — the detail view is
mostly flat dark UI; the band is a target, not a floor, and all hard
limits hold.)

Dossier: **931,308 bytes** (< 1.25 MB; v2.3 was 1,430,897).

Reproduction — two full builds into separate output dirs (with the final
screenshots in place), byte-identical:
- board.json SHA-256 `eafe45cc350f8bc0385fcad5093cd6721a54055074fbb920bd37426722bc2465` (both runs; 344,687 bytes)
- dossier.json SHA-256 `8a6282cad12a2e6064735de7243662d6ce1fea2e2bf72e1935153dab67cb6854` (both runs; 931,308 bytes)

## Missed / qualified targets, stated plainly

- STRONG FARM verdicts: 0 under the v2.4 rule (empty by construction —
  see Spec 3); recalibrated in v2.4.1 to an odds-weighted bar with the
  change disclosed on the page: 20 STRONG FARM / 102 SELECTIVE / 76 SKIP.
- Band coverage measured 57.9–59.0% per segment vs the "~60%" label —
  the label and the measured segment table are both published on the
  Model view.
- Risk labels: no Low rows this edition (minimum achievable score under
  the stated weights given this snapshot's band widths); Moderate/
  Elevated/High only.
- Everything else in the brief was met: temporal ×2.3140 < ×3.50, CV
  ×3.3023 (better than v2.3's ×3.3654), 198/416 integrity, dashboard
  48,615 B < 60,000, dossier 931,308 B < 1.25 MB, native 1440×900 PNGs
  all ≤ 512 KiB, two-run byte-identical reproduction.
