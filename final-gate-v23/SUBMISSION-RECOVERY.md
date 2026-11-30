# SUBMISSION & RECOVERY ADDENDUM — Token Radar v2.3 (token-radar-01)

Companion to `FINAL-GATE-REPORT.md` in this folder. All figures VERIFIED by Muse Utama (Kimo) from server responses on 30 Nov 2026 unless labelled otherwise. Raw server outputs are in `recovery-raw/`.

## 1. First submission (per the Final Gate) — accepted, then gate-failed

Executed 30 Nov 2026 under Tommy's green light (11:30 WIB) and his two-step sequence: kit refreshed through the official download (`https://make.fun/c/token-radar-01/kit`, tarball 17,514,969 B, SHA-256 `3a1a02440f7e49fec997afcf7602b2127863372548e7332ef8d82d118d8aeb2f`; contents inspected before extraction; competition.yaml SHA `86f07ff7…` and snapshot.json SHA `42a71213…` identical to the previous kit; RULES.txt now 104,616 B), kit check re-run on commit `64d3d91` + the Final Gate bundle: `ok: true, failed: []`. Then submitted:

- Submission `01a22ab9-0f15-70fb-8f12-ffcb7c0df1ea`, claim code AF-W4G9X-S49QF-QVPMN-CTQDG, server time 2026-11-30T04:31:40Z, stage scored, all 30 intake checks pass/skip (no fail).
- **Result: `judge_state = gate_failed`, breakdown `valid` earned 0.** The house judge does not rate the entry. The single failed harness gate row (server status text): **screenshots** — the row requires 3 to 4 PNG/JPEG screenshots, each at most 512 KiB, long side at most 1440 px, short side at least 800 px. The artifact held `screenshots/01-board.png` at **1480x1150** (long side 40 px over) and `screenshots/02-detail.png` at **2063x1250** (623 px over). File sizes were within the cap.
- Root cause (owned): the build targeted the brief's screenshot file-size band and the local verifications measured bytes, never pixel dimensions; the local kit check does not run the harness gate (it states grading is the server's), so the defect first became visible at submission. The original builder brief in fact specified the pixel limits (1440x900 target) — the shipped files did not meet them and no verification step measured them.
- Consequence under Force_Last: this unrated entry became the counted entry, displacing v2.1 (last known #360 of 22,962, 94.8037%, 20-0-0). Recorded to the LAB HUB as HUB-109.

## 2. Recovery fix (Tommy's GO, 30 Nov 11:36 WIB; no blind retest — model and board content unchanged)

- A dedicated fixer builder session surfaced the anchor line first (kit init re-run inside the repo; `makefun anchor 67cbd6688d0d5f7d35e4278fa0057fa5a0aec77c round 34388956`), then changed ONLY the two PNG files and committed as `ccf9867dc78367fa0a57789e3732b56a45c473e6` (git identity Kimo / kimo@heyiya.ai):
  - `01-board.png`: 1480x1150 → **1440x1119**, 205,098 B. Deviation, disclosed by the builder and accepted: a pure lossless Lanczos resample re-encoded to 604,334 B (over the 512 KiB cap), so after the resample a deterministic adaptive palette quantization (256 colors, median-cut, no dither) was applied. Kimo inspected the result visually: board fully legible, no visible damage (flat-colour UI).
  - `02-detail.png`: 2063x1250 → **1440x873**, 502,149 B (pure Lanczos resample).
  - `03-model.png`: untouched (1330x1200, 316,083 B — already compliant).
- Local reproduction of `main.ts` (two runs, refreshed kit's input): board.json SHA-256 `422ed7c682143be0…` — **identical to the pre-fix board** (model and content provably unchanged); dossier.json 1,430,897 B, SHA-256 `160c834b284f6172…`, byte-identical across both runs; all three output screenshots within every gate limit; dossier within the gate's 1.5 MiB cap (RULES: dossier at most 1.5 MiB). Note: `02-detail.png` at 502,149 B sits above the RULES guidance band of 300–350 KB per screenshot, but inside every binding limit (per-file 512 KiB; dossier total 1.5 MiB).
- Bundle: four sessions locked explicitly (parent `01131683…`, builder `14f30aa8…`, continuation `8f5feae7…`, fixer `9ebe94e1…`), `--no-discover --no-family --provider meta --effort default --mcp none` + the 76,116 B system-prompt file; usage file extended to 17 rows (fixer row from muse.db: 1,773,232 in / 5,106 out), 14 attached. Dry-run clean (no missing facts). Bundle `bundle-v23-fix.tar.gz`, 1,756,107 B, SHA-256 `9d12a081c6aff212ae54df22ecab3509d3e9a3f055881cb77da6e22d1630235a`.
- Full kit check (refreshed kit) on commit `ccf9867…` + the new bundle: **`ok: true`, `failed: []`** — transcripts_present PASS (4 sessions), thinking_reproduces PASS 77.7% (1,020/1,312 authored, 0 pasted), thinking_priced PASS (14 records), thinking_in_window PASS, thinking_revised PASS, transcripts_run_record PASS. thinking_fresh remains a SKIP note (the continuation session's 294 lines; the check's own text: a note, the entry is not rejected). thinking_own_work SKIP with the reason that the sessions fetched this competition's own failed-submission breakdown and none of it sits in the deliverable.

## 3. Recovery submission — gate passed, rated 20-0-0

- Submission **`01a22ac1-3edb-7402-9c23-d31f1aa4947b`**, claim code AF-G6E3G-NRRV0-93AVS-37SAX, server time 2026-11-30T04:40:37Z (11:40:37 WIB), title "Launch Radar", commit `ccf9867…`, transcript bundle SHA `9d12a081…` (matches).
- Intake: passed its checks (stage checked), then grading: **stage scored, `judge_state = rated`, breakdown `valid` earned 1** — the harness gate is passed and valid = 1 is restored. This entry is now the counted entry (Force_Last).
- **Dev judge result (GLM house judge, provisional): win rate 94.5458%** (win_rate_micro 945458), standard error 0.9340 pt, interval **[93.0094%, 96.0822%]**, **20 matches: 20 wins, 0 draws, 0 losses** against the house anchors. finalist: false, provisional: true.
- **Artifact byte-identity:** the server's artifact SHA-256 `160c834b284f617207d118b284f2292bb94a5093ee8c8bc0f49ebd6421530ce2` (1,430,897 B) is exactly Kimo's local reproduction — what was verified locally is what the judge rated.
- Per-call reason texts are not embedded in the submission payload (for v2.1 they were recovered from the full competition dataset); the match-level record above is complete as returned by the API. The entry's leaderboard rank is tracked by the standing quota watch.
- Comparison with v2.1's dev figures (94.8037%, interval [93.3107; 96.2967], 20-0-0): the point estimate is 0.26 pt lower, the intervals overlap almost entirely, and the record is identical. Both are provisional dev numbers; the final is re-judged from zero. Competition deadlines: entries close 2026-12-14T10:00:00Z; result due 2026-12-28T22:10:00Z (29 Dec 05:10 WIB).

## 4. Evidence (in `recovery-raw/`)

| File | Content |
|---|---|
| `submit-v23-fix.log` | Recovery submit output (receipt, claim code). |
| `submit-v23-fix-status.json` | CLI status at checked stage ("passed every validity check, grading under way"). |
| `fix-status-api.json` | API status: stage scored. |
| `fix-breakdown.json` | Breakdown: valid earned 1. |
| `fix-submission.json` | Full submission resource incl. scores (win rate, interval, 20-0-0, artifact SHA). |
| `gate-fix-dryrun.log` / `gate-fix-bundle.log` / `gate-fix-check.json` | Recovery bundle dry-run, bundle build, and full kit check (`ok: true, failed: []`). |
