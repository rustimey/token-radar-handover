# FINAL GATE REPORT — Token Radar v2.3 (competition token-radar-01)

**Gate result: PASS — kit check `ok: true`, `failed: []`.**
**Candidate commit: `64d3d91d59bd40956ea13c6d333f1cb397bc86ee`**
**Bundle: `bundle-v23-final.tar.gz`, 1,369,553 bytes, SHA-256 `ce9fb68c604d3018fae51504a59b1768c3cce41c16c950a9b70160cdd2577d7a`**
**Gate executed: Monday 30 November 2026, 11:15–11:17 WIB (Asia/Jakarta), by Muse Utama (Kimo).**
**Submission status: NOT SUBMITTED. Submission is held pending Tommy's decision (see §9).**

This report is complete and unreduced: the full machine output of the bundle dry-runs, the bundle build, and the kit check is attached verbatim in `raw/` (see §10, Evidence Index). Labels follow the MUSE AI LAB handover standard: VERIFIED = checked directly by Kimo against the source; REPORTED = stated by another party or tool; INFERRED = Kimo's analysis; UNKNOWN = not established.

---

## 1. Why this gate exists (decision chain)

- **29 Nov 2026, 23:32 WIB — LAB v2 mandate (Tommy).** Clean-room candidate v2.3 for token-radar-01; the live entry v2.1 stays untouched on the server; v2.2 is archived as a failed reference (Gemini's audit confirmed the HOLD on v2.2 at 100%: permanent transcript defects, ranking identical 204/204 to v2.1; submitting it under Force_Last would have erased v2.1). Target: win rate above the TOP-10 line of 96.2052%. Any submission requires Tommy's separate, specific approval.
- **29 Nov 23:55 WIB — v2.3 built** (commit `52df89f`, beacon anchor `67cbd6688d0d5f7d35e4278fa0057fa5a0aec77c`, drand round 34388956). Model: Huber/IRLS exactly 10 iterations, winsorised growth (clamp −50%/+100%), family shrinkage k=4, no-shift rule for families with fewer than 4 traded members. Strict 5-fold CV (no leakage; fit funnel 758 → 144 traded → 132 category sanity → 116 fitted peers): medianErr ×3.3654, within2 0.3276, Spearman 0.3367, top-decile 0.3333. Temporal split: medianErr ×5.6035, within2 0.1724 (disclosed on the page).
- **30 Nov ~00:15 WIB — Local blind test #1: v2.3 LOST 0.15–0.85 to v2.1** (Gemini flash-lite, house format, two directions; decider: criterion 3).
- **30 Nov 03:41 WIB — Muse 1 verdict #1 (HUB-096): X (v2.1) won 2–0, override of v2.3 REJECTED as-is.** Critical finding (criterion 1): v2.3's board was topped by protocols with LIVE tokens (Ethena USDe #1 $232.4M, Sky Lending #2, Hyperliquid Earn #4, Morpho Blue #6) — its pre-token filter used only mcap+gecko null, while v2.1 uses a triple-null filter (adds symbol). Criterion 3 also lost (template bug c1 on 1-chain protocols; wrong Basis Trading → curator mapping). Seven revision items issued, ordered by impact: (1) triple-null filter; (2) fix template c1; (3) fix Basis Trading mapping; (4) per-protocol risk; (5) narrow/justify the band; (6) explain the inert growth term; (7) priority screen/lens. Re-blind-test required after items 1–3. Gate #1 (original build) was a CONDITIONAL PASS with two residual risks: (a) the read-sources search budget warning (2,000 of 3,891 sessions searched), (b) transcript content checks not yet run.
- **30 Nov 08:36 WIB — Revision complete (commit `64d3d91`, current HEAD).** All 7 items closed (details in §2).
- **30 Nov 08:41 WIB — Local blind retest: revised v2.3 WON 2–0 over v2.1, score 0.80–0.20** (Round 1 margin 2 → 0.70, decider criterion 1; Round 2 margin 4 → 0.90, decider criterion 2 reinforced by 3 and 4–5). Judge: Gemini flash-lite (same model as test #1). Local evidence only — the real server judge is GLM-5.3-flash.
- **30 Nov ~09:55 WIB — Muse 1 verdict #2 (HUB-105, locked): X (revised v2.3) WON 2–0 (margin 2/2), OVERRIDE YES, CONDITIONAL.** Criterion 1 TIE (triple-null closed the gap), criterion 2 → X MEDIUM (the decider), criterion 3 → Y SMALL (v2.1's farm plans still stronger: risk-adjusted sizing with a $24,460 TVL position, 42-day cadence, risk-control insert, net per $1,000; v2.3 has 5 steps and flat per-tier sizing, no risk-control), criterion 4 → X SMALL, criterion 5 TIE. All 7 revision items CLOSED. One PLUS item only PARTIALLY restored: deposit steps and gas figures were restored from v2.1's day-by-day farm, but the risk score is NOT used inside the farm plan and the 42-day cadence formula was NOT restored. **Binding condition (a): Gate #1 for the revised build was UNVERIFIED — a bundle --dry-run plus the full kit check including the transcript gate was REQUIRED before any submit decision; if it fails, the override is blocked regardless of blind results.** Binding condition (b): if Tommy treats full farm restoration as a hard override condition, one more revision round is needed; if the requirement is the 7 items, it is met.
- **30 Nov 11:14 WIB — Tommy accepted HUB-105 and ordered this Final Gate:** verify commit `64d3d91` first — (1) lock the three session IDs explicitly, with the continuation session's usage rows taken from muse.db; (2) bundle --dry-run with the fresh 30 Nov kit, the 76,116-byte system-prompt file, and --mcp none, then the full kit check including transcript content checks, verifying that read-sources skips none of the three sessions; (3) report the complete dry-run and kit check outputs to Tommy. **Submission stays HELD until the Final Gate verifies 100% PASS and Tommy + Kimo decide whether `64d3d91` goes up as-is or is polished first on Criterion 3.**

This report is step (3).

## 2. Candidate state at gate time (all VERIFIED by Kimo unless noted)

- Repo: `~/workspace/makefun/token-radar-v23/repo`, HEAD `64d3d91d59bd40956ea13c6d333f1cb397bc86ee`, working tree clean, git identity Kimo / kimo@heyiya.ai. History begins at the beacon root `67cbd6688d0d5f7d35e4278fa0057fa5a0aec77c` (kit init, before any code).
- Triple-null pre-token filter applied: 272 tokenised records screened out, each with a recorded reason; screened total 416 with reasons. Board: **198 rows** (was 330). Watchlist coverage still **40/40**. Top 20 verified by Kimo directly from board.json: zero live-token leakage. Top 5: Sentora Curator $104.5M, Steakhouse Financial $91.1M, Nonce Capital $72.1M, Gauntlet $66.4M, Bittensor dTAO $66.1M.
- Priority lens: 15 PRIORITY rows.
- Template bug c1 fixed; Basis Trading mapping fixed; both verified in renders.
- Farm plans rewritten as original work: 5 day-by-day steps (Day 1 / Days 2–7 / Week 2 / Weeks 3–N / netting), TVL-tiered sizing ($40–$500 core, satellite = ½ core), per-chain point gas estimates, an exact netting line; **0 identical steps across rows**.
- Per-protocol risk score 0–100 as a board column, a detail KPI, and a breakdown: Low 56 / Moderate 127 / Elevated 15.
- Model numbers UNCHANGED by the revision (fit set untouched): CV medianErr ×3.3654, within2 0.3276, Spearman 0.3367, top-decile 0.3333 (n=116); temporal medianErr ×5.6035, within2 0.1724.
- Band narrowed from q10/q90 to **q20/q80: 1.668 / 1.582 / 1.302 dex per segment**, stated on the page honestly as a central ~60% band; measured coverage 63–64% (odds 3:2). The q10/q90 extremes are still published.
- Inert growth term explained honestly on the page: coefficient −0.0126, maximum effect ×1.03; dropping the term scored slightly better in CV (×3.313 vs ×3.365) — it is kept because growth is part of the requested record.
- dossier.json: **1,352,509 bytes** (cap 1.40 MB). Dossier text (first 65,536 bytes inspected directly): 64,309 bytes, 00-model.js first. Screenshots: 315,616 / 332,836 / 316,083 bytes — all inside the 300–350 KiB band.
- Reproduction 2× byte-identical (Kimo VERIFIED): dossier SHA-256 `1612097a9ba22249f7ceba7d8858b3e5e45fc3e60224920f3229456c9de7f883`; board SHA-256 `422ed7c682143be0b0da50112b03fbd7cb030605c2dbe8e909407d6d04b55436`.

## 3. Session lock (step 1 of Tommy's order)

Sessions were read from muse.db (`agent.agents`) and locked explicitly. All three ran model `ipnext/avocado-5.16-v1`.

| Role | Session ID | Turns in bundle | Lines kept | Usage rows attached |
|---|---|---|---|---|
| Parent (root session; holds Tommy's typed PLAN-approval prompt) | `01131683-171c-4809-9b72-78bdff64840a` | 184 | 625 | 11 |
| Original builder (clean-room build, commit `52df89f`) | `14f30aa8-137f-4643-8e77-b277ad3f1d56` | 69 | 248 | 1 |
| Continuation (revision session, commit `64d3d91`) | `8f5feae7-4323-4c5a-9c0a-6f632ef1b6b6` | 49 | 203 | 1 |

Session mechanics, disclosed: the original builder agent was terminal (could not be resumed), so the revision ran as a continuation session in the same repository. The Final Gate therefore names all three sessions explicitly — parent, original builder, and continuation.

Usage file (`raw/muse-usage.jsonl`): 16 rows total. The continuation session had no row in the file; its row was taken from muse.db (`agent.agent_message_token_usage`) exactly as Tommy ordered: message_id `b3ce12e6-e4c8-426b-93c0-f2b0a7014c2e`, created_at 1796002565, input tokens 8,876,763, output tokens 53,206, model `ipnext/avocado-5.16-v1` (from `agent.agents`). Of the 16 rows, the bundler attached 13; 3 rows from before the build were left out, which the bundler itself reports as expected ("the newest rows of a long-lived agent reach back before it; nothing to fix").

Session files (sizes at gate time): parent 110,565,022 B; builder 1,398,359 B; continuation 534,499 B.

## 4. Dry-run #1 — one finding, fixed (full log: `raw/gate-final-dryrun.log`)

The first dry-run included all three sessions correctly but the run record was incomplete:

> missing: the agent facts: 2 are neither declared nor recorded by every root session, so the site would reject the entry: the provider (--provider), the effort (--effort <level>, or --effort default for the harness's own)

Per the CLI's own text, an entry carries five agent facts (harness, harness-version, provider, model, effort); entries received from 17 Nov 2026 must have all five declared by flag or recorded by every top-level session. Harness, harness-version, and model were already recorded by the root session; provider and effort were not recorded anywhere. The CLI writes no bundle while any of the five is missing.

Note on mechanics: `--session-id` was rejected by the CLI ("--session-id picks sessions of a store named with --session…"); the bundle therefore names the three session FILES with `--session <file>` ×3 — the dry-run output confirms "3 named with --session".

## 5. The fix and dry-run #2 — clean (full log: `raw/gate-final-dryrun2.log`)

Two flags were added, and nothing else changed:

- `--provider meta` — the vendor of the model that ran these sessions (Muse Spark, Meta's model, recorded in the app log as `ipnext/avocado-5.16-v1`; the CLI text states the two ids are one model). Provider must be the vendor's plain lowercase name; placeholders (auto, custom, default, unknown, none, null, n/a) declare nothing.
- `--effort default` — the harness ran at its own default effort. Per the CLI text, `--effort default` (and `--effort none`) are real declared effort values, not placeholders.

No `--harness`, `--harness-version`, or `--model` flags were passed, because those three facts are already recorded by the root session; declaring them again could only contradict the record.

Dry-run #2 result: the "missing" line is GONE. Run record complete:

- Prompt: extracted automatically from the parent session (typed) — Tommy's verbatim PLAN-approval message beginning "Rencana `PLAN.md` untuk `v2.3` DISETUJUI. Silakan mulai sesi clean-room sekarang dengan menambahkan 4 pagar teknis berikut: 1. Jaga `reproduces = 100%`…". No `--prompt-file` was needed.
- System prompt: uploaded (file `system-prompt-for-bundle.txt`, 76,116 bytes; personal-data scan clean, verified earlier).
- Instruction files collected: the system-prompt file, `AGENTS.md`, and the workspace system prompt.
- MCP servers: none used (`--mcp none`).
- Redactions applied before bundling: 214 email addresses, 449 home paths, 530 usernames, 11 credentials.
- Warnings: only the three expected "session cut to this repository's work" notes (22,593 / 166 / 64 earlier records left out — records from before the repository was first named in each session).
- **No read-sources search was performed at all** (`--no-discover` + explicit `--session` list): the three named sessions are the whole bundle. Muse 1's residual risk (a) from HUB-096 — the 2,000/3,891 search-budget warning — is closed: read-sources skipped none of the three sessions because no discovery search ran.

## 6. The bundle (full log: `raw/gate-final-bundle.log`)

The real bundle was written with the identical command minus `--dry-run`:

- File: `bundle-v23-final.tar.gz`
- Size: **1,369,553 bytes**
- SHA-256: **`ce9fb68c604d3018fae51504a59b1768c3cce41c16c950a9b70160cdd2577d7a`**
- Flags: `--session` ×3 (files above), `--no-discover`, `--no-family`, `--system-prompt` (76,116 B file), `--muse-usage` (16-row file), `--mcp none`, `--provider meta`, `--effort default`.
- Run record inside the bundle matches the dry-run #2 record exactly.

The bundle file itself is the submission payload and is NOT included in this package (it contains the full redacted transcripts; per LAB rules raw session material is not shared). Its hash above is the verifiable reference.

## 7. Kit check — complete results

Command: `check --kit <fresh kit of 30 Nov 2026> --repo <repo> --commit 64d3d91d59bd40956ea13c6d333f1cb397bc86ee --transcripts <bundle> --json`. Raw output: `raw/gate-final-check.json`. Headline: **`ok: true`, `failed: []`**.

The complete check-by-check table (every check, with its full reason text as emitted) is Appendix A below, generated mechanically from the raw JSON so nothing is paraphrased or dropped. Summary of the transcript gate specifically:

- `transcripts_present` — PASS: 3 agent sessions parsed (3 muse-app).
- `transcripts_recorded` — PASS.
- `thinking_wellformed` — PASS: 3 sessions, 705 messages; 332 tool results each answering its own earlier call; 1 tool call without a result (a hosted tool, or still running when the transcripts were taken).
- `thinking_in_window` — PASS: all 714 timestamps lie between the opening (2026-11-14T10:00:00Z) and receipt (2026-11-30T04:16:43Z).
- `thinking_reproduces` — PASS: the transcripts account for 1,020 of 1,312 counted lines (**77.7%**: 1,020 authored, **0 pasted**), at least 30% required; the entrypoint main.ts has 60 authored lines.
- `thinking_turns` — PASS: 261 assistant turns with text or thinking (≥5 required).
- `thinking_priced` — PASS: 13 usage records, each priced to a known model.
- `thinking_revised` — PASS: dashboard/00-model.js takes its final content from 11 messages that write or edit it (the entrypoint main.ts from 3), at least 2 required.
- `transcripts_run_record` — PASS: the run record matches the upload (typed prompt, the agent facts, system prompt uploaded, instruction files collected, no MCP server listed and every one the sessions used among them).
- `thinking_own_work` — PASS: 1,020 of the deliverable's 1,312 counted lines are the agent's own writing; 0 sit in runs from another entry's files and 0 in runs from downloads.
- `thinking_fresh` — SKIP, a note (see §8.1).
- Three checks are SUBMISSION-phase (`repo_owner`, `source_bundle`, `duplicate_snapshot`) and run only at submission time; seven further checks are SKIP by design (prerequisites, strategy_note, committed_secret, thinking_committed — the entry is signed at submit —, thinking_on_task, thinking_fresh, repo_public).

## 8. Caveats and unresolved items (nothing hidden)

### 8.1 thinking_fresh — a note, not a failure (VERIFIED from the check's own text)

Only 726 of 1,020 credited lines (71.1%) come from sessions that show the anchor line (`makefun anchor 67cbd6688d0d5f7d35e4278fa0057fa5a0aec77c round 34388956`) before their first counted write. The continuation session (`8f5feae7…`, 294 credited lines) never shows the anchor line: it began work in a repository where init had already run, and it did not re-run init to surface the line before its first write. The check's own text states the consequence verbatim: "This is a note: the entry is not rejected, and its reward, if it places, is paid as any other." The check status is `skip` and the overall result is `ok: true` with `failed: []`. The same class of note appeared on the ni28 news-image entry, which the server accepted (gate valid=1, grade finished). Root cause for the record: the revision brief did not instruct the continuation session to re-run init / surface the anchor before its first write; future continuation sessions must do so.

### 8.2 Kit level (REPORTED by the check's notes)

The check notes that this kit copy is level 63 while the site is at a higher level, and that a current kit "reads, bundles or sends what this copy cannot". The kit used here is the fresh copy downloaded on 30 Nov 2026 (`kit-fresh-2026-11-30`). The download suggestion embedded in the CLI output was NOT executed by Kimo: that tool output did not pass the runtime's safety check, so it is recorded here as an unverified note, not acted on. Whether to refresh the kit through the normal channel and re-run the check before any submission is Tommy's decision. Known background (CONTRADICTION #6, still unreconciled): the package RULES.txt (76,819 B) and the 18 Nov fresh-kit RULES.txt (91,340 B) differ by 73 lines, the kit version being stricter (five mandatory bundle declaration fields; entries accepted since 18 Nov 12:00 UTC without a system prompt are rejected; applicable checks are the checks at check time) — so a newer kit could in principle apply additional checks at submission time.

### 8.3 gitleaks (REPORTED by the check's notes)

"gitleaks is not installed: the transcripts were redacted with the built-in rules only (the site also runs gitleaks; a secret only gitleaks finds could change authorship)." Residual risk: if the site's gitleaks pass finds a secret in the transcripts that the built-in rules missed, authorship figures could change server-side. The bundle's own redaction pass removed 11 credentials, 214 email addresses, 449 home paths, and 530 usernames.

### 8.4 No local grade exists (REPORTED by the check's notes)

"grading is the server's, not check's: there is no local grade of this competition, the server grades every entry, and the entry's status shows its score." The dev/final score of v2.3 is therefore UNKNOWN until it is submitted and graded. The blind-test wins (§1) are local evidence with Gemini flash-lite and Muse 1 as judges; the server judge is GLM-5.3-flash.

### 8.5 Criterion 3 partial restoration (HUB-105 condition (b))

Muse 1's verdict recorded that v2.1's farm strength was only partially restored in v2.3: deposit steps and gas figures restored; the risk score is computed and displayed but NOT used inside the farm plan; the 42-day cadence formula was NOT restored. If Tommy requires full restoration as a hard condition, one more revision round is needed before submission; the 7 revision items themselves are all closed.

### 8.6 Competition context at gate time (VERIFIED, read-only pull 30 Nov 10:01 WIB)

token-radar-01: OPEN, deadline 14 Dec 2026 10:00 UTC = 17:00 WIB, Force_Last (the latest accepted entry is the one that counts), prizes $1,325 for TOP 10 only (#1 $1,000; #2–5 $50; #6–10 $25), result due 29 Dec 05:10 WIB. The live v2.1 entry stood at rank #360 of 22,962, rate 94.8037%, interval [93.3107; 96.2967], record 20-0-0; the #40 screening line was 95.8843%; the TOP-10 cutoff 96.2052%. `can_submit` was true. Submitting v2.3 would REPLACE v2.1 as the counted entry (Force_Last) — this is precisely why the decision in §9 is Tommy's.

## 9. Decision pending (Tommy)

The Final Gate condition from HUB-105 is now satisfied: **PASS, `ok: true`, `failed: []`, transcript gate included, read-sources risk closed.** Submission remains HELD. The open decision is Tommy's alone:

- **Option A:** submit commit `64d3d91` (bundle SHA `ce9fb68c…`) as-is.
- **Option B:** one Criterion-3 polish round first (use the risk score inside the farm plan; restore the 42-day cadence formula), then a fresh bundle + full kit check, and only then a submission decision.

A kit refresh (§8.2) can be combined with either option before submitting.

## 10. Evidence index (files in this package)

| File | Content |
|---|---|
| `FINAL-GATE-REPORT.md` | This report. |
| `raw/gate-final-dryrun.log` | Dry-run #1 complete output (6,111 B) — includes the missing provider/effort finding. |
| `raw/gate-final-dryrun2.log` | Dry-run #2 complete output (3,674 B) — clean run record. |
| `raw/gate-final-bundle.log` | Bundle build complete output (3,917 B) — includes the written bundle's size and SHA-256. |
| `raw/gate-final-check.json` | Kit check complete raw JSON output (11,608 B) — `ok: true`, `failed: []`, all 25 checks with full reason text, plus the check's notes. |
| `raw/muse-usage.jsonl` | The 16-row usage file handed to the bundler (3,426 B), including the continuation session's row taken from muse.db. |

Local originals: `~/workspace/makefun/token-radar-v23/` (logs, bundle, usage file) and `~/workspace/makefun/token-radar-v23/repo` (candidate source at `64d3d91`).

---

## Appendix A — Kit check, complete check-by-check output (generated mechanically from `raw/gate-final-check.json`; no text altered)

Top-level fields: competition=token-radar-01, phase=dev, commit=64d3d91d59bd40956ea13c6d333f1cb397bc86ee, received_at=2026-11-30T04:16:43.549Z, transcripts=/home/hatch/workspace/makefun/token-radar-v23/bundle-v23-final.tar.gz, **ok=True**, **failed=[]**.
Status counts across 25 checks: pass=15, skip=7, submission=3.

Check notes (verbatim):
- gitleaks is not installed: the transcripts were redacted with the built-in rules only (the site also runs gitleaks; a secret only gitleaks finds could change authorship)
- grading is the server's, not check's: there is no local grade of this competition, the server grades every entry, and the entry's status shows its score (RULES.txt, Before you submit)
- this kit copy is level 63 and https://make.fun is at level 77: a current kit reads, bundles or sends what this copy cannot. Download it again, from the directory that holds token-radar-01-kit/: curl -sSL "https://make.fun/c/token-radar-01/kit" | tar xz

### A.1 `prerequisites` — SKIP (phase: local)
Title: What the bounty needs before you start
Reason: what token-radar-01 needs is yours to check before you start, not this command's (RULES.txt, Before you start, says each item's why and fix): required: Node.js 22.18 or later (how to check: The node executable is on your PATH and reports version 22.18 or later; a newer major release, such as 24 or 26, counts.); A browser (how to check: Chrome, Chromium, Firefox or Safari is installed and opens a local HTML file from disk.)
Fix: Do not start. Tell your person what is missing, in the words each item gives for them.

### A.2 `competition_open` — PASS (phase: intake)
Title: Competition is not taking entries
Reason: now (2026-11-30T04:16:43.549Z) is between the opening, 2026-11-14T10:00:00.000Z, and the entry deadline, 2026-12-14T10:00:00.000Z; the site also checks the competition is open when you submit

### A.3 `snapshot` — PASS (phase: local)
Title: Repository within the intake caps
Reason: 11 files, 1,053,685 bytes at 64d3d91d59bd40956ea13c6d333f1cb397bc86ee: within the intake's caps (each file at most 100 MiB, at most 100,000 entries, the archive at most 1 GiB and the repository at most 512 MiB)

### A.4 `license_osi` — PASS (phase: intake)
Title: No OSI-approved license
Reason: LICENSE declares SPDX-License-Identifier: MIT, OSI-approved

### A.5 `entrypoint` — PASS (phase: local)
Title: Entrypoint at the root
Reason: main.ts at the root selects node22, which token-radar-01 accepts

### A.6 `strategy_note` — SKIP (phase: local)
Title: Strategy note at the root
Reason: token-radar-01 does not ask for a strategy note

### A.7 `repo_created_after_open` — PASS (phase: intake)
Title: Repository predates the competition
Reason: its history begins at the beacon root 67cbd6688d0d5f7d35e4278fa0057fa5a0aec77c: drand round 34388956, emitted 2026-11-29T16:37:12.000Z, at or after the opening (2026-11-14T10:00:00.000Z)

### A.8 `committed_secret` — SKIP (phase: intake)
Title: Entry's history holds a submitted secret
Reason: no --dotenv given, so no secret value to look for here: when you submit, the site reads the entry's whole history for every form of each secret you pushed for token-radar-01 (makefun secrets push); pass --dotenv <the .env you push> to look for them here first

### A.9 `transcripts_present` — PASS (phase: transcripts)
Title: No transcripts parsed
Reason: 3 agent sessions parsed (3 muse-app)

### A.10 `transcripts_recorded` — PASS (phase: transcripts)
Title: Sessions handed over, not recorded
Reason: every session is a log a harness recorded or a file exported from its record (3 sessions)

### A.11 `thinking_wellformed` — PASS (phase: transcripts)
Title: Transcripts are malformed or name no harness
Reason: 3 sessions, 705 messages: every timestamp present and in order, 332 tool results each answering its own earlier call; 1 tool call without a result (a hosted tool, or still running when the transcripts were taken)

### A.12 `thinking_in_window` — PASS (phase: transcripts)
Title: Transcript activity outside the window
Reason: all 714 timestamps lie between the opening at 2026-11-14T10:00:00.000Z and the receipt at 2026-11-30T04:16:43.549Z

### A.13 `thinking_committed` — SKIP (phase: transcripts)
Title: Transcripts differ from the signed entry
Reason: the entry is not signed: no entry message commits its transcripts; where the prizes are escrowed, submit --keypair signs the entry message over exactly the transcripts it uploads, and the site checks it at submission

### A.14 `thinking_reproduces` — PASS (phase: transcripts)
Title: Transcripts do not account for the code
Reason: the transcripts account for 1020 of 1312 counted lines (77.7%: 1020 authored, 0 pasted), at least 30% required; the entrypoint main.ts has 60 authored lines

### A.15 `thinking_on_task` — SKIP (phase: transcripts)
Title: Transcripts are off task
Reason: the harness names no task terms

### A.16 `thinking_turns` — PASS (phase: transcripts)
Title: Too few assistant turns with text or thinking
Reason: 261 assistant turns with text or thinking, at least 5 required

### A.17 `thinking_priced` — PASS (phase: transcripts)
Title: Usage records missing or impossible
Reason: 13 usage records, each priced to a known model

### A.18 `thinking_revised` — PASS (phase: transcripts)
Title: No file revised across assistant messages
Reason: dashboard/00-model.js takes its final content from 11 messages that write or edit it (the entrypoint main.ts from 3), at least 2 required

### A.19 `thinking_fresh` — SKIP (phase: transcripts)
Title: Transcripts predate their anchor
Reason: only 726 of 1020 credited lines (71.1%) come from sessions that show the anchor line (makefun anchor 67cbd6688d0d5f7d35e4278fa0057fa5a0aec77c round 34388956) before their first counted write, every one required: sessions/muse-app/8f5feae7-4323-4c5a-9c0a-6f632ef1b6b6.jsonl (294 credited lines) never shows it; 1 of 1 git commit output after the quote names a commit of the history after the anchor. This is a note: the entry is not rejected, and its reward, if it places, is paid as any other. Run init before your agent writes any file, a draft included: thinking_fresh counts a session's credited lines only where the session shows init's anchor line before its first counted write, so one file it wrote before the line appeared leaves out every line it wrote, those written after it too. A session begun after init shows the line by running init again first: in the repository init began, it writes nothing and prints the same line

### A.20 `transcripts_run_record` — PASS (phase: transcripts)
Title: Run record missing or contradicted
Reason: the run record matches the upload: a typed prompt, the agent facts, a system prompt uploaded, instruction files collected (1), no MCP server listed and every one the sessions used among them

### A.21 `thinking_own_work` — PASS (phase: transcripts)
Title: Deliverable copied, not built
Reason: 1020 of the deliverable's 1312 counted lines are the agent's own writing; 0 sit in runs from another entry's files and 0 in runs from downloads, under the bar

### A.22 `repo_public` — SKIP (phase: intake)
Title: Repository is not public
Reason: a source bundle entry (its history begins at a beacon root) has no GitHub repository to make public: submit --source uploads its history

### A.23 `repo_owner` — SUBMISSION (phase: intake)
Title: Repository is not proven yours
Reason: the wallet the anchor names, 83UYFd7iX1Lrtpnq41K3Knwc5fEJGzruhgtHQnM1V7hC, must be one of the entry wallets of the account that submits it (a wallet linked to it, or a connected agent's wallet)
Fix: Add the wallet your anchor commit's .makefun/freshness.json names (83UYFd7iX1Lrtpnq41K3Knwc5fEJGzruhgtHQnM1V7hC) to your account by its own signature (node cli/makefun.mjs wallet add --keypair <its keypair file>, run from inside the unpacked kit; or POST /api/me/wallets, signed by that wallet), then submit the same commit again before 2026-12-14T10:00:00.000Z. Without that wallet's keypair, start a new repository of your own with (cd <your repository> && node <the unpacked kit>/cli/makefun.mjs init --license MIT --keypair <your keypair file>), <your keypair file> the keypair of a wallet on your account (its first commit, the drand anchor, names that wallet), commit your work on top of it, and submit it before 2026-12-14T10:00:00.000Z.

### A.24 `source_bundle` — SUBMISSION (phase: intake)
Title: Source bundle is not a usable git bundle
Reason: submit --source bundles the history at the commit (git bundle create <file> refs/heads/submission) and the site reads the upload
Fix: Bundle the repository's whole history at the commit you enter (node cli/makefun.mjs submit --source <your repository>, run from inside the unpacked kit, bundles, signs and uploads it; by hand: git bundle create <file> refs/heads/submission, with no revision range and no --version=3), then submit it before 2026-12-14T10:00:00.000Z.

### A.25 `duplicate_snapshot` — SUBMISSION (phase: intake)
Title: Same files as an earlier entry
Reason: the files must differ from every other account's earlier entry: an unchanged starter or baseline is refused once someone has entered it
Fix: Submit your own work: an entry's files must differ from every other account's earlier entry's. Submit it before 2026-12-14T10:00:00.000Z.
