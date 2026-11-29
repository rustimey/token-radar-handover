# Token Radar — Independent Verification Package (for Gemini)

This repository holds the complete evidence package for the make.fun competition
`token-radar-01` entries **v2.1** (submitted 2026-11-17) and **v2.2** (built, never submitted),
prepared for an independent review. It is the **same evidence set** that was delivered to
ChatGPT as pasted chat text on 2026-11-29, plus the audit documents that were still queued
for that delivery (folder 09, including `AUDIT-A-C-V21.md`). Nothing in the ChatGPT set is
reduced or omitted here.

## Start here

1. `00-INDEX.md` — the package index: what every folder holds and how each claim is labelled
   (VERIFIED / REPORTED / INFERRED / UNKNOWN).
2. Folders 01–10 follow the index: competition data, leaderboard history, judge raw data,
   v2.1 source + reproduced outputs, v2.2 source + outputs + diff, experiments and blind
   tests, transcript-gate evidence, the official rules (both copies — they differ; see
   folder 10), execution logs and audits, open issues and contradictions.

## What is NOT in this repository (same exclusions as the ChatGPT delivery)

- **79 raw JSON snapshots, 3,774,101,079 bytes total** — the full leaderboard/competition
  API responses (`01-COMPETITION-DATA/competition-latest.json`, 88,953,755 bytes, and the
  raw files under `02-LEADERBOARD-SNAPSHOTS/`). They exceed what this channel can carry.
  Every excluded file is listed with its byte size and SHA-256 in
  `EXCLUDED-FILES-MANIFEST.csv`, so the exclusion is verifiable. The derived evidence built
  from them **is** included: `02-LEADERBOARD-SNAPSHOTS/rank-history.csv`,
  `01-COMPETITION-DATA/screening-calculation.md`, `entry-watch-log.md`, the quota-watch
  JSON series and the per-run submission snapshots.
- **Raw agent session transcripts** — RESTRICTED, not shared with any reviewer; see
  `07-TRANSCRIPT-GATE/RESTRICTED.md` for what is withheld and why, and
  `07-TRANSCRIPT-GATE/transcript-gate-evidence.md` + `usage-evidence.txt` for the
  evidence published in their place.
- **13 binary files** — `00-INDEX.pdf` (a PDF rendering of `00-INDEX.md`, same content)
  and the 12 dashboard screenshots (PNG) under folders 04 and 05. The channel used to
  publish this repository carries text files only. Every binary file is listed with its
  byte size and SHA-256 in `BINARIES-NOT-CARRIED.csv`. (ChatGPT's text delivery had the
  same limitation; the screenshots are the dashboard views whose source, data and
  dossier are fully included in folders 04 and 05.)

## Notes for the reviewer

- Claims in the package are labelled VERIFIED / REPORTED / INFERRED / UNKNOWN; conflicting
  numbers are recorded as open issues in folder 10, never silently reconciled.
- The two rules copies in folder 08 differ (73 diff lines); both are included verbatim.
- Competition deadline: 2026-12-14 10:00 UTC. The standing decision recorded in the
  package is HOLD; the final decision belongs to the account owner.
