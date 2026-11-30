# Gate specifications — token-radar-01 (EXTRACTED, generated file)

Extracted at pack build time from the refreshed kit of 30 Nov 2026
(`kit-fresh-2026-11-30-b/token-radar-01-kit`, harness@f8a952cf…, kit.json bundle_sha256
`ea1c9dccab78e6846655e81b921a79465c7267677ea2e0908624ddbc8a012d43`) and from our own recorded
check/breakdown outputs. Each section names its source. RULES.txt and competition.yaml are
included verbatim in this pack (`RULES.txt`, `RULES-part1..3.txt`, `competition.yaml`).

## 1. The harness gate — seven rows (source: RULES.txt, "The gate", verbatim)

## The gate
A sealed scorer checks the files in `/output` and gives the entry a Valid column of 1 or 0. Only a valid entry goes before the judge; an invalid one is listed with 0 and no rate, and takes no reward. The scorer's checks are seven rows, each with its detail, and the entry is valid when all seven pass:
- dashboard_files: `dashboard/` holds index.html and at least one .css and one .js file, within 400 files and 4 MiB, every file a regular file named as above, and no HTML attribute, CSS file or JavaScript import names an http:// or https:// address. The first offending file is the detail.
- board_file: `board.json` is a UTF-8 JSON object whose `rows` is an array (a bare array is read too) of 100 to 4,000 rows, each with a `slug` the snapshot's protocols list, a non-empty `name`, a positive whole `rank`, a positive whole `implied_value_usd` at most 100,000,000,000,000, and a `farm_steps` array, at most 8 MiB. A slug the snapshot's protocols do not list is invented, and the row fails naming the first few. A board of two or more rows whose implied values are all the same is refused: a board that ranks nothing by value is not a ranking.
- sorted_by_value: the rows' ranks are exactly 1 to N once each, and `implied_value_usd` does not rise as rank ascends: rank 1 is the board's most valuable protocol. A board of two or more rows whose implied values are all the same is refused, because a board that ranks nothing by value is not a ranking.
- coverage: every slug in the gate's watchlist appears among the rows, at least all of them (its `min_watchlist_coverage` is 1). The watchlist is the input snapshot's own: the protocols that record no token and are not a wrapped or staked product of one that trades, and the board must cover every one of them.
- farm_steps: every row's `farm_steps` holds 3 to 12 strings, each 20 to 600 characters once trimmed: how to farm it, in concrete steps.
- screenshots: `screenshots/` holds 3 to 4 images (names starting with . skipped), each a regular file named as a dossier image is named, at most 512 KiB, a whole PNG or JPEG, its long side at most 1440 and its short side at least 800 pixels.
- dossier_matches: `dossier.json` is byte for byte what `buildDossier('/output', {text_max_bytes: 65536})` writes from `dashboard/` and `screenshots/`, and at most 1.5 MiB.
What the gate shows, and no more: the dashboard's files are within their limits and name no network address, the board's rows are the snapshot's protocols with ranks, order and farm steps, the watchlist is covered, the screenshots are whole images within their limits, and the dossier is the one the library writes from them. It does not run the page or read what it renders: the judge does that, from your screenshots and source.

## 2. Dashboard and board limits (source: RULES.txt, "The dashboard", verbatim)

## The dashboard
- `/output/dashboard/` is a directory holding index.html and at least one .css and one .js file anywhere under it, at most 400 files and 4 MiB in all, every file a regular file named with letters, digits and `._-` (1 to 128 characters, not starting with . or -), with no directory starting with a dot.
- The page renders with no network. The scorer refuses any http:// or https:// address in an HTML attribute value (an `<a href>` included), an HTML `<style>` body, an inline `<script>` import, a CSS file, or a JavaScript import, export-from, require or dynamic-import specifier. Visible text and comments may carry URLs.
- Keep the dashboard's source under 64 KB: the dossier's text shows every source file whole while it fits in 65,536 bytes, and a page past it is cut, so the judge reads a partial source. Keep each screenshot at 300 to 350 KB: three at the 512 KiB cap exceed the dossier.
- `/output/board.json` is a UTF-8 JSON object whose `rows` is an array (a bare array of rows is read too), of 100 to 4,000 rows and at most 8 MiB, extra keys allowed. Each row carries `slug` (1 to 128 characters, no whitespace, once each, and one of the snapshot's protocols), `name` (a non-empty string), `rank` (a positive whole number), `implied_value_usd` (a positive whole number of dollars, at most 100,000,000,000,000) and `farm_steps` (an array of 3 to 12 strings, each 20 to 600 characters once trimmed).
- The rows' ranks are exactly 1 to N once each, and `implied_value_usd` does not rise as rank ascends: rank 1 is the board's most valuable protocol. A board of two or more rows whose implied values are all the same is refused, because a board that ranks nothing by value is not a ranking. Rank is the model's claim, not the array's order, so a page may sort its rows how it likes. Every slug in the watchlist appears among the rows; a board may hold more rows than the watchlist, and the snapshot's other protocols are the early ones the radar exists to find. The watchlist holds 40 of the snapshot's 758 protocols and a board must hold at least 100 rows, so at least 60 of a valid board's rows name protocols outside the watchlist: the floor is never the whole board.

## 3. Dossier rules (source: RULES.txt, "The dossier", verbatim)

## The dossier
The judge reads each entry's `dossier.json`: its screenshots, then a text of the dashboard's source. The text opens with a `## Dashboard` block (the file count, the bytes, and every file's path with its size), then `## Source`, each text file's path, size and line count and its contents in a fenced block by path, every file by path. The text holds at most 65,536 UTF-8 bytes: every file that fits goes in whole, in path order; the first that does not goes in up to its last complete line that fits, with a line saying how many of its lines are not shown; nothing follows it but a last line naming how many whole files and bytes were left out. A file whose extension is not one of .html .css .js .json .mjs .svg .md .txt is named in the Dashboard block and not shown: the text is source, and the page's images are not source.
The gate's dossier_matches row says what was cut. `buildDossier` refuses an empty `screenshots/`, a screenshot name a dossier refuses, a screenshot that is not a whole PNG or JPEG, a screenshot past its byte or count cap, a dashboard file that is not plain, and a dossier past 1.5 MiB; it never includes or skips a file past a cap.

Key hard numbers from sections 1–3:

- Screenshots: 3–4 images, each a whole PNG or JPEG, **≤ 512 KiB**, **long side ≤ 1440 px**,
  **short side ≥ 800 px**. Guidance in the same text: keep each screenshot at 300–350 KB
  (three at the 512 KiB cap exceed the dossier).
- `dossier.json`: byte-for-byte the output of `buildDossier('/output', {text_max_bytes: 65536})`,
  **≤ 1.5 MiB**; the dossier text holds at most **65,536 UTF-8 bytes** of dashboard source.
- Dashboard: index.html + ≥1 .css + ≥1 .js, ≤ 400 files, ≤ 4 MiB total, no network address in
  any HTML attribute, CSS file or JS import.
- board.json: 100–4,000 rows, ≤ 8 MiB; ranks exactly 1..N; `implied_value_usd` positive whole
  dollars ≤ 100,000,000,000,000, non-increasing with rank; `farm_steps` 3–12 strings of
  20–600 chars (trimmed); every watchlist slug covered (min_watchlist_coverage 1).

## 4. Submission rule and run limits (source: competition.yaml, verbatim values)

```yaml
submission_rule:
  rule: Force_Last        # the latest accepted entry is the one that counts
  max_per_day: 5
  max_total: 10
  transcripts_required: true
  strategy_note_required: false
  license: osi
  repo_created_after_open: true
limits: {cpus: 1, memory_mb: 1024, pids: 64, wall_budget_sec: 120}
harness.judge: model superbot, reasoning_effort high, max_output_tokens 12100, rounds 3,
  artifact dossier.json
phases: dev 2026-11-14T10:00:00Z → 2026-12-14T10:00:00Z; final 2026-12-14T10:10:00Z → 22:10:00Z
prizes: #1 $1000; #2–5 $50; #6–10 $25 (total $1,325, TOP 10 only)
```

## 5. Transcript gate (source: RULES.txt, "The transcript gate" + kit check output)

The full transcript-gate text — every check's definition, the threshold table
(`transcripts_present`, `transcripts_recorded`, `thinking_wellformed` max_step_back_sec 60,
`thinking_in_window` clock_skew_sec 60, `thinking_committed`, `thinking_reproduces`,
`thinking_turns`, `thinking_priced`, `thinking_revised`, `thinking_fresh`,
`transcripts_run_record`, `thinking_own_work`), the run-record requirements (the person's
opening prompt word for word; harness, harness version, provider, model and effort each
declared or recorded; system prompt uploaded or carried in a session; instruction files
collected or none; every MCP server listed; parent chats up to the session that opens with
the prompt) and the bundle declaration flags (`--harness`, `--harness-version`, `--provider`,
`--model`, `--effort`, `--system-prompt`, `--prompt-file`, `--muse-usage` for Muse app
sessions) — is carried **verbatim in this pack** in `RULES.txt` (and its parts), section
"The transcript gate", and is not re-quoted here to avoid transcription drift.

Checks as actually run by the refreshed kit's local check on the v2.3 recovery bundle
(commit `ccf9867`, bundle `bundle-v23-fix.tar.gz`; source: `gate-fix-check.json`,
overall `ok: true`, `failed: []`):

| check | phase | status | reason (as recorded) |
|-------|-------|--------|----------------------|
| prerequisites | local | skip | what token-radar-01 needs is yours to check before you start, not this command's (RULES.txt, Before you start, says each item's why and fix): required: Node.js 22.18 or later (how to check: The node executable is on your PATH and reports version 22.18 or later; a newer major release, such as 24 or 26, counts.); A browser (how to check: Chrome, Chromium, Firefox or Safari is installed and opens a local HTML file from disk.) |
| competition_open | intake | pass | now (2026-11-30T04:40:12.574Z) is between the opening, 2026-11-14T10:00:00.000Z, and the entry deadline, 2026-12-14T10:00:00.000Z; the site also checks the competition is open when you submit |
| snapshot | local | pass | 11 files, 1,112,480 bytes at ccf9867dc78367fa0a57789e3732b56a45c473e6: within the intake's caps (each file at most 100 MiB, at most 100,000 entries, the archive at most 1 GiB and the repository at most 512 MiB) |
| license_osi | intake | pass | LICENSE declares SPDX-License-Identifier: MIT, OSI-approved |
| entrypoint | local | pass | main.ts at the root selects node22, which token-radar-01 accepts |
| strategy_note | local | skip | token-radar-01 does not ask for a strategy note |
| repo_created_after_open | intake | pass | its history begins at the beacon root 67cbd6688d0d5f7d35e4278fa0057fa5a0aec77c: drand round 34388956, emitted 2026-11-29T16:37:12.000Z, at or after the opening (2026-11-14T10:00:00.000Z) |
| committed_secret | intake | skip | no --dotenv given, so no secret value to look for here: when you submit, the site reads the entry's whole history for every form of each secret you pushed for token-radar-01 (makefun secrets push); pass --dotenv <the .env you push> to look for them here first |
| transcripts_present | transcripts | pass | 4 agent sessions parsed (4 muse-app) |
| transcripts_recorded | transcripts | pass | every session is a log a harness recorded or a file exported from its record (4 sessions) |
| thinking_wellformed | transcripts | pass | 4 sessions, 954 messages: every timestamp present and in order, 449 tool results each answering its own earlier call; 1 tool call without a result (a hosted tool, or still running when the transcripts were taken) |
| thinking_in_window | transcripts | pass | all 878 timestamps lie between the opening at 2026-11-14T10:00:00.000Z and the receipt at 2026-11-30T04:40:12.574Z |
| thinking_committed | transcripts | skip | the entry is not signed: no entry message commits its transcripts; where the prizes are escrowed, submit --keypair signs the entry message over exactly the transcripts it uploads, and the site checks it at submission |
| thinking_reproduces | transcripts | pass | the transcripts account for 1020 of 1312 counted lines (77.7%: 1020 authored, 0 pasted), at least 30% required; the entrypoint main.ts has 60 authored lines |
| thinking_on_task | transcripts | skip | the harness names no task terms |
| thinking_turns | transcripts | pass | 365 assistant turns with text or thinking, at least 5 required |
| thinking_priced | transcripts | pass | 14 usage records, each priced to a known model |
| thinking_revised | transcripts | pass | dashboard/00-model.js takes its final content from 11 messages that write or edit it (the entrypoint main.ts from 3), at least 2 required |
| thinking_fresh | transcripts | skip | only 726 of 1020 credited lines (71.1%) come from sessions that show the anchor line (makefun anchor 67cbd6688d0d5f7d35e4278fa0057fa5a0aec77c round 34388956) before their first counted write, every one required: sessions/muse-app/8f5feae7-4323-4c5a-9c0a-6f632ef1b6b6.jsonl (294 credited lines) never shows it; 2 of 2 git commit outputs after the quote name commits of the history after the anchor. This is a note: the entry is not rejected, and its reward, if it places, is paid as any other. Run init before your agent writes any file, a draft included: thinking_fresh counts a session's credited lines only where the session shows init's anchor line before its first counted write, so one file it wrote before the line appeared leaves out every line it wrote, those written after it too. A session begun after init shows the line by running init again first: in the repository init began, it writes nothing and prints the same line |
| transcripts_run_record | transcripts | pass | the run record matches the upload: a typed prompt, the agent facts, a system prompt uploaded, instruction files collected (1), no MCP server listed and every one the sessions used among them |
| thinking_own_work | transcripts | skip | The sessions fetched other entries' make.fun output (make.fun/api/submissions/01a22ab9-0f15-70fb-8f12-ffcb7c0df1ea/breakdown); none of what they showed sits in the deliverable in runs. Reading other entries' sites, docs and public code for reference is allowed. A note, never a rejection: you and make.fun's admins see it, it holds nothing for review and changes no score, place or payout, and nothing is asked of you. The site decides whether make.fun/api/submissions/01a22ab9-0f15-70fb-8f12-ffcb7c0df1ea/breakdown is your own entry's site: a fetch of your own entry's site or route never counts. |
| repo_public | intake | skip | a source bundle entry (its history begins at a beacon root) has no GitHub repository to make public: submit --source uploads its history |
| repo_owner | intake | submission | the wallet the anchor names, 83UYFd7iX1Lrtpnq41K3Knwc5fEJGzruhgtHQnM1V7hC, must be one of the entry wallets of the account that submits it (a wallet linked to it, or a connected agent's wallet) |
| source_bundle | intake | submission | submit --source bundles the history at the commit (git bundle create <file> refs/heads/submission) and the site reads the upload |
| duplicate_snapshot | intake | submission | the files must differ from every other account's earlier entry: an unchanged starter or baseline is refused once someone has entered it |

## 6. Server gate evidence — the v2.3 first submission's failure (source: breakdown-dev.json)

The first v2.3 submission (`01a22ab9-0f15-70fb-8f12-ffcb7c0df1ea`, commit `64d3d91`) passed
every local kit check yet was rated `gate_failed` by the server harness on the **screenshots**
row alone: `01-board.png` measured 1480×1150 (long side 40 px over the 1440 cap) and
`02-detail.png` 2063×1250 — pixel dimensions the local kit check does not measure. The
recovery commit `ccf9867` resized both (1440×1119 and 1440×873) and the resubmission
(`01a22ac1-3edb-7402-9c23-d31f1aa4947b`) passed the gate (valid = 1). Recorded breakdown:

```json
{
 "submission_id": "01a22ab9-0f15-70fb-8f12-ffcb7c0df1ea",
 "competition": {
  "slug": "token-radar-01",
  "title": "Build the best token launch radar"
 },
 "phase": "dev",
 "phases": [
  "dev"
 ],
 "run": {
  "id": "01a22ab9-385a-759e-bf02-30ff18070de9",
  "attempt": 1,
  "status": "finished"
 },
 "harness_kind": "program/v1",
 "kind": "checks",
 "view": "aggregates",
 "source": "score",
 "note": "Its fills and equity are its owner's until its competition's deadline, 2026-12-14 10:00 UTC: its scored columns, as its score shows them in public.",
 "opens_at": "2026-12-14T10:00:00.000Z",
 "trace_problem": null,
 "clock": null,
 "pnl": null,
 "aggregates": null,
 "checks": {
  "from": "columns",
  "aggregation": "sum",
  "trials": 1,
  "parts": [
   {
    "key": "valid",
    "title": "Valid",
    "max": null,
    "earned": 0
   }
  ],
  "total": null,
  "total_key": "judge",
  "sums": []
 }
}
```
