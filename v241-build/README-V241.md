# Launch Radar v2.4.1 — polish build (Token Radar, token-radar-01)

Status: BUILT + LOCALLY VERIFIED. NOT bundled, NOT submitted. Awaiting Muse 1's light blind
confirmation vs the live entry and Tommy's submit decision.

- Repo lineage: v2.3 `ccf9867` (live) → v2.4 `7891193` → **v2.4.1 `88d917c`**
- Basis: Muse 1's locked double-blind verdict HUB-114 (v2.4 beat v2.1 and v2.3, 2-0 each) —
  GO with one polish round closing three points. This folder carries the full source of v2.4.1.

## The three polish items

1. **Growth ablation (K2 literal risk closed).** The 7-day TVL growth term (fraction, winsorised
   [−50%, +100%], linear; the previous edition carried it at −0.0126) was run through this edition's
   dual held-out selection as a full candidate and its row is printed in the model view's ablation
   table: CV ×3.3462 with / ×3.5295 without; temporal ×2.9479 with / ×2.4743 without. Growth
   *improved* cross-validation but *worsened the temporal split*, so the either-split rule drops it.
   Final model unchanged: intercept + log10(TVL) + log10(chains); CV medianErr ×3.3023 and temporal
   ×2.3140 bit-identical to v2.4.
2. **Footnote ↔ model-view sync.** The board footnote and the model view now tell the same story:
   growth was a tested candidate, dropped for worsening the temporal split, numbers in the table.
3. **STRONG FARM recalibration (K3), disclosed on the page.** Old rule (net $/h ≥ 20 AND odds ≥ 25%)
   returned 0 of 198 — empty by construction, because the shrinkage estimator's observed odds cap is
   0.2596 (reached by exactly 1 row). New rule: STRONG FARM iff (launch_odds × net $/h) ≥ 4.0 AND
   net $/h ≥ 20 → **STRONG 20 / SELECTIVE 102 / SKIP 76**. Row-level diff vs v2.4: exactly 20 verdict
   changes, zero other field changes (implied values, odds, EV untouched).

## Gate measurements (verified by Kimo, 2026-11-30)

- Screenshots: native 1440×900 viewport captures, no resizing — 01-board 220,704 B; 02-detail
  137,589 B; 03-model 302,314 B (all ≤ 512 KiB).
- dossier.json: 931,308 B (< 1.25 MB), SHA-256 `8a6282cad12a2e6064735de7243662d6ce1fea2e2bf72e1935153dab67cb6854`
- board.json: SHA-256 `eafe45cc350f8bc0385fcad5093cd6721a54055074fbb920bd37426722bc2465`
- Reproduction: two full builds byte-identical (board + dossier SHAs above).
- Dashboard sources total: 48,615 B (< 60,000 B, so the full source fits the dossier text block).
- Integrity: 758 = 144 traded + 198 board + 416 screened; watchlist 40/40.

## Binaries (Drive, anyone-with-the-link)

Build folder (3 screenshots + dossier.json + board.json of v2.4.1):
https://drive.google.com/drive/folders/1jJyt9uZCFg6I-7Epm5nVxdjweFut19zr

## Next step

Light blind confirmation package for Muse 1 (v2.4.1 vs the live v2.3, unlabeled) is in the LAB HUB
Drive folder `blind-v241-confirmation-2026-11-30`. Bundle + submit remain held for Tommy's decision
after that verdict.
