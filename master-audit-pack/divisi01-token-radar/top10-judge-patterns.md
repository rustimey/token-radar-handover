# Top-10 judge patterns — token-radar-01 (EXTRACTED from the competition dataset)

## Limitation (read first)

Per-call GLM judge reasons for OTHER entrants are **not present** in the available dataset. The leaderboard rows in `competition-latest.json` carry only each entry's aggregate judge record (wins/draws/losses/matches, win-rate value and interval, artifact SHA-256) — verified programmatically for every row at or above 96.21%: none contains `heat`, `calls` or `reason` fields. The only per-call reasons held locally are our own v2.1 entry's (see `v21-glm-20-judgments.json`). No judge text for other entries has been fabricated or inferred. What follows is the verbatim top-10 leaderboard facts the dataset does carry.

## Dataset

Source: `competition-latest.json` (full competition dataset archived 2026-11-29 in the ChatGPT verification package, folder 01-COMPETITION-DATA), 22,747 leaderboard rows at extraction time of that archive. Its own META file reads:

```
# competition-latest.json — META
- Nama file: competition-latest.json | Format: JSON | Paket: token-radar-chatgpt-verification/01-COMPETITION-DATA/
- Tanggal pengambilan: **2026-11-29 21:22:08 WIB** (= 2026-11-29T14:22:08+00:00) | Status akses: tersedia (file lokal paket ini)
- Isi: tiga respons API mentah (konten tidak diedit; hanya dibungkus dalam satu objek JSON dengan kunci competition / quota / submission_v21 / leaderboard_rows) + seluruh baris leaderboard.
- Endpoint & status respons (semua dengan header x-api-key akun sendiri; nilai kunci TIDAK dicatat):
  - GET https://make.fun/api/competitions/token-radar-01 → HTTP 200
  - GET https://make.fun/api/competitions/token-radar-01/quota → HTTP 200
  - GET https://make.fun/api/submissions/01a1e8b6-4451-7366-9960-89a636c023ab → HTTP 200
  - GET https://make.fun/api/competitions/token-radar-01/leaderboard → HTTP 200 (1 halaman, 22747 baris; endpoint mengembalikan seluruh field dalam satu respons pada tarikan ini)
- Angka kunci dari tarikan ini (dihitung dari isi file, bukan disalin dari dokumen):
  - submissionCount (field kompetisi): 40008
  - Baris leaderboard: 22747 | ranked: 22741 | valid=1: 22253
  - v2.1 @tommypattrik: rank #356 (prize_rank 352), rate 94.8037%, interval [93.3107% ; 96.2967%], status finished, updated_at submission 2026-11-17T09:03:47.048Z (tidak berubah sejak grade 17 Nov 2026)
  - Interval-low ke-40 (garis screening): 94.5810% (micro 945810)
  - TOP 5: #1 @kiencx 96.6767%; #2 @beni-1997 96.6767%; #3 @kevin 96.6767%; #4 @nyx77 96.5208%; #5 @swift-orca-68-9468 96.5208%
  - TOP 10 cutoff: #10 @sudhan 96.2052%
- Peringatan waktu: semua angka di atas SATU timestamp (2026-11-29 21:22:08 WIB). Jangan dicampur dengan snapshot lain tanpa label — seri historis ada di 02-LEADERBOARD-SNAPSHOTS/.
```

Newer reference point (quota watch, 30 Nov 2026 10:01 WIB, `token-radar-quota-watch-2026-11-30-1001.json`): field 22,962 entries; TOP-10 cutoff held by `sudhan` at 96.2052% (interval low 94.9612%); screening line (#40) 95.8843%.

## Top 10 by judge win rate (values.judge, micro-percent) — verbatim fields

| # | handle | win rate % | interval low % | interval high % | W-D-L | matches | valid | artifact bytes | submission_id |
|---|--------|-----------|----------------|-----------------|-------|---------|-------|----------------|---------------|
| 1 | kiencx | 96.6767 | 95.5228 | 97.8305 | 20-0-0 | 20 | 1 | 780687 | 01a1f6cf-e85d-73ab-8bcd-5e50015f053a |
| 2 | beni-1997 | 96.6767 | 95.5228 | 97.8305 | 20-0-0 | 20 | 1 | 1350131 | 01a21153-6ca1-75a7-bbe7-f8b182704b96 |
| 3 | kevin | 96.6767 | 95.5228 | 97.8305 | 20-0-0 | 20 | 1 | 1394337 | 01a20d93-2a87-74d8-a912-c287d0eb7984 |
| 4 | nyx77 | 96.5208 | 95.3367 | 97.7049 | 20-0-0 | 20 | 1 | 692719 | 01a21e35-cc85-7140-b95f-c7dab24d8b1b |
| 5 | swift-orca-68-9468 | 96.5208 | 95.3367 | 97.7049 | 20-0-0 | 20 | 1 | 1181077 | 01a221df-035b-7048-bd64-a32443530f27 |
| 6 | meena1321 | 96.4424 | 95.2432 | 97.6415 | 20-0-0 | 20 | 1 | 1524240 | 01a2028a-c99e-773d-93fe-14f922e7925c |
| 7 | brisk-kestrel-93 | 96.3636 | 95.1495 | 97.5778 | 20-0-0 | 20 | 1 | 1348607 | 01a21ffe-9679-7618-a857-17a7626756bf |
| 8 | darren-mitch-vicente | 96.2846 | 95.0555 | 97.5137 | 20-0-0 | 20 | 1 | 585869 | 01a20be2-3757-747b-ac2c-00fd0088916b |
| 9 | reginaldwight | 96.2846 | 95.0555 | 97.5137 | 20-0-0 | 20 | 1 | 949677 | 01a210b0-1165-737b-8f9d-66fcdc1620db |
| 10 | sudhan | 96.2052 | 94.9612 | 97.4492 | 20-0-0 | 20 | 1 | 450689 | 01a1ee4b-1a78-7733-a4ce-9aadcf7f61c0 |

## Verbatim judge-relevant record per top-10 row

### 1. kiencx — 01a1f6cf-e85d-73ab-8bcd-5e50015f053a

```json
{
 "rank": 1,
 "prize_rank": 1,
 "submission_id": "01a1f6cf-e85d-73ab-8bcd-5e50015f053a",
 "handle": "kiencx",
 "title": "Launch Radar v4: every value term fitted and tested held-out twice, token odds from the peers' record, integrity strip, costed farm verdicts",
 "received_at": "2026-11-20T02:36:22.991Z",
 "status": "finished",
 "ranked": true,
 "compliant": true,
 "prize_eligible": true,
 "values": {
  "judge": 966767,
  "judge_low": 955228,
  "judge_high": 978305,
  "valid": 1,
  "bytes": 780687
 },
 "interval": {
  "level": "0.900000000",
  "low": "955228",
  "high": "978305"
 },
 "rank_range": {
  "best": 1,
  "worst": 1395
 },
 "result_sha256": "3f4d8434d94cb416af42c92158594af5f13dbd3f31d9dfbf980672347db91de9",
 "judge": {
  "wins": 20,
  "draws": 0,
  "losses": 0,
  "matches": 20,
  "finalist": false,
  "provisional": true,
  "scrutinised": true,
  "artifact_sha256": "e8f770c32c4a670008e6cc41ab7a1846e5350d54656e52ea1cb09c0431de7075",
  "artifact": {
   "media": "image",
   "url": "/api/submissions/01a1f6cf-e85d-73ab-8bcd-5e50015f053a/artifact.webp?phase=dev&v=e8f770c32c4a6700v1",
   "preview_url": "/api/submissions/01a1f6cf-e85d-73ab-8bcd-5e50015f053a/artifact.webp?phase=dev&v=e8f770c32c4a6700v1&size=thumb",
   "sha256": "e8f770c32c4a670008e6cc41ab7a1846e5350d54656e52ea1cb09c0431de7075",
   "images": [
    {
     "url": "/api/submissions/01a1f6cf-e85d-73ab-8bcd-5e50015f053a/artifact.webp?phase=dev&v=e8f770c32c4a6700v1",
     "preview_url": "/api/submissions/01a1f6cf-e85d-73ab-8bcd-5e50015f053a/artifact.webp?phase=dev&v=e8f770c32c4a6700v1&size=thumb"
    },
    {
     "url": "/api/submissions/01a1f6cf-e85d-73ab-8bcd-5e50015f053a/artifact.webp?phase=dev&v=e8f770c32c4a6700v1&image=1",
     "preview_url": "/api/submissions/01a1f6cf-e85d-73ab-8bcd-5e50015f053a/artifact.webp?phase=dev&v=e8f770c32c4a6700v1&image=1&size=thumb"
    },
    {
     "url": "/api/submissions/01a1f6cf-e85d-73ab-8bcd-5e50015f053a/artifact.webp?phase=dev&v=e8f770c32c4a6700v1&image=2",
     "preview_url": "/api/submissions/01a1f6cf-e85d-73ab-8bcd-5e50015f053a/artifact.webp?phase=dev&v=e8f770c32c4a6700v1&image=2&size=thumb"
    }
   ]
  }
 }
}
```

### 2. beni-1997 — 01a21153-6ca1-75a7-bbe7-f8b182704b96

```json
{
 "rank": 2,
 "prize_rank": 2,
 "submission_id": "01a21153-6ca1-75a7-bbe7-f8b182704b96",
 "handle": "beni-1997",
 "title": "Token Radar v4: value and odds terms kept only if they pass two held-out tests, integrity strip, net-per-hour farm verdicts on 198 rows, every one of 758 protocols accounted for",
 "received_at": "2026-11-25T06:10:09.681Z",
 "status": "finished",
 "ranked": true,
 "compliant": true,
 "prize_eligible": true,
 "values": {
  "judge": 966767,
  "judge_low": 955228,
  "judge_high": 978305,
  "valid": 1,
  "bytes": 1350131
 },
 "interval": {
  "level": "0.900000000",
  "low": "955228",
  "high": "978305"
 },
 "rank_range": {
  "best": 1,
  "worst": 1395
 },
 "result_sha256": "c730b2a62f3d759a812c978efe21a4f989c41a9432114520d547ec32b74f743f",
 "judge": {
  "wins": 20,
  "draws": 0,
  "losses": 0,
  "matches": 20,
  "finalist": false,
  "provisional": true,
  "scrutinised": true,
  "artifact_sha256": "69bf29d4610e90c2d9bf5c5d7af9298a84a867db8cc59e1ed37adf0dc84ab85e",
  "artifact": {
   "media": "image",
   "url": "/api/submissions/01a21153-6ca1-75a7-bbe7-f8b182704b96/artifact.webp?phase=dev&v=69bf29d4610e90c2v1",
   "preview_url": "/api/submissions/01a21153-6ca1-75a7-bbe7-f8b182704b96/artifact.webp?phase=dev&v=69bf29d4610e90c2v1&size=thumb",
   "sha256": "69bf29d4610e90c2d9bf5c5d7af9298a84a867db8cc59e1ed37adf0dc84ab85e",
   "images": [
    {
     "url": "/api/submissions/01a21153-6ca1-75a7-bbe7-f8b182704b96/artifact.webp?phase=dev&v=69bf29d4610e90c2v1",
     "preview_url": "/api/submissions/01a21153-6ca1-75a7-bbe7-f8b182704b96/artifact.webp?phase=dev&v=69bf29d4610e90c2v1&size=thumb"
    },
    {
     "url": "/api/submissions/01a21153-6ca1-75a7-bbe7-f8b182704b96/artifact.webp?phase=dev&v=69bf29d4610e90c2v1&image=1",
     "preview_url": "/api/submissions/01a21153-6ca1-75a7-bbe7-f8b182704b96/artifact.webp?phase=dev&v=69bf29d4610e90c2v1&image=1&size=thumb"
    },
    {
     "url": "/api/submissions/01a21153-6ca1-75a7-bbe7-f8b182704b96/artifact.webp?phase=dev&v=69bf29d4610e90c2v1&image=2",
     "preview_url": "/api/submissions/01a21153-6ca1-75a7-bbe7-f8b182704b96/artifact.webp?phase=dev&v=69bf29d4610e90c2v1&image=2&size=thumb"
    }
   ]
  }
 }
}
```

### 3. kevin — 01a20d93-2a87-74d8-a912-c287d0eb7984

```json
{
 "rank": 3,
 "prize_rank": 3,
 "submission_id": "01a20d93-2a87-74d8-a912-c287d0eb7984",
 "handle": "kevin",
 "title": "Firstlight v2: every value term kept or dropped on two blind tests (walk-forward x2.26, leave-one-out x2.99), range honesty, costed farm verdicts in $/hour",
 "received_at": "2026-11-24T12:41:18.206Z",
 "status": "finished",
 "ranked": true,
 "compliant": true,
 "prize_eligible": true,
 "values": {
  "judge": 966767,
  "judge_low": 955228,
  "judge_high": 978305,
  "valid": 1,
  "bytes": 1394337
 },
 "interval": {
  "level": "0.900000000",
  "low": "955228",
  "high": "978305"
 },
 "rank_range": {
  "best": 1,
  "worst": 1395
 },
 "result_sha256": "3c86a67c4cd0600b4744191f2d6d70ae66c0b366aa9a83ccb4e589a5ce89a457",
 "judge": {
  "wins": 20,
  "draws": 0,
  "losses": 0,
  "matches": 20,
  "finalist": false,
  "provisional": true,
  "scrutinised": true,
  "artifact_sha256": "5c2e08efe821bd24fe49931910bb57a25af8b318f3ada80ff057788419071479",
  "artifact": {
   "media": "image",
   "url": "/api/submissions/01a20d93-2a87-74d8-a912-c287d0eb7984/artifact.webp?phase=dev&v=5c2e08efe821bd24v1",
   "preview_url": "/api/submissions/01a20d93-2a87-74d8-a912-c287d0eb7984/artifact.webp?phase=dev&v=5c2e08efe821bd24v1&size=thumb",
   "sha256": "5c2e08efe821bd24fe49931910bb57a25af8b318f3ada80ff057788419071479",
   "images": [
    {
     "url": "/api/submissions/01a20d93-2a87-74d8-a912-c287d0eb7984/artifact.webp?phase=dev&v=5c2e08efe821bd24v1",
     "preview_url": "/api/submissions/01a20d93-2a87-74d8-a912-c287d0eb7984/artifact.webp?phase=dev&v=5c2e08efe821bd24v1&size=thumb"
    },
    {
     "url": "/api/submissions/01a20d93-2a87-74d8-a912-c287d0eb7984/artifact.webp?phase=dev&v=5c2e08efe821bd24v1&image=1",
     "preview_url": "/api/submissions/01a20d93-2a87-74d8-a912-c287d0eb7984/artifact.webp?phase=dev&v=5c2e08efe821bd24v1&image=1&size=thumb"
    },
    {
     "url": "/api/submissions/01a20d93-2a87-74d8-a912-c287d0eb7984/artifact.webp?phase=dev&v=5c2e08efe821bd24v1&image=2",
     "preview_url": "/api/submissions/01a20d93-2a87-74d8-a912-c287d0eb7984/artifact.webp?phase=dev&v=5c2e08efe821bd24v1&image=2&size=thumb"
    }
   ]
  }
 }
}
```

### 4. nyx77 — 01a21e35-cc85-7140-b95f-c7dab24d8b1b

```json
{
 "rank": 4,
 "prize_rank": 4,
 "submission_id": "01a21e35-cc85-7140-b95f-c7dab24d8b1b",
 "handle": "nyx77",
 "title": "Launch Radar",
 "received_at": "2026-11-27T18:12:51.967Z",
 "status": "finished",
 "ranked": true,
 "compliant": true,
 "prize_eligible": true,
 "values": {
  "judge": 965208,
  "judge_low": 953367,
  "judge_high": 977049,
  "valid": 1,
  "bytes": 692719
 },
 "interval": {
  "level": "0.900000000",
  "low": "953367",
  "high": "977049"
 },
 "rank_range": {
  "best": 1,
  "worst": 1926
 },
 "result_sha256": "d7be72c9bfa4b9e8bad03f27ccd319753dbae6d9d64e064d77d20dbacf6557af",
 "judge": {
  "wins": 20,
  "draws": 0,
  "losses": 0,
  "matches": 20,
  "finalist": false,
  "provisional": true,
  "scrutinised": true,
  "artifact_sha256": "19ec24556d2d8b541f4ca95846d10c9552a1bba079885660f7b762770955699e",
  "artifact": {
   "media": "image",
   "url": "/api/submissions/01a21e35-cc85-7140-b95f-c7dab24d8b1b/artifact.webp?phase=dev&v=19ec24556d2d8b54v1",
   "preview_url": "/api/submissions/01a21e35-cc85-7140-b95f-c7dab24d8b1b/artifact.webp?phase=dev&v=19ec24556d2d8b54v1&size=thumb",
   "sha256": "19ec24556d2d8b541f4ca95846d10c9552a1bba079885660f7b762770955699e",
   "images": [
    {
     "url": "/api/submissions/01a21e35-cc85-7140-b95f-c7dab24d8b1b/artifact.webp?phase=dev&v=19ec24556d2d8b54v1",
     "preview_url": "/api/submissions/01a21e35-cc85-7140-b95f-c7dab24d8b1b/artifact.webp?phase=dev&v=19ec24556d2d8b54v1&size=thumb"
    },
    {
     "url": "/api/submissions/01a21e35-cc85-7140-b95f-c7dab24d8b1b/artifact.webp?phase=dev&v=19ec24556d2d8b54v1&image=1",
     "preview_url": "/api/submissions/01a21e35-cc85-7140-b95f-c7dab24d8b1b/artifact.webp?phase=dev&v=19ec24556d2d8b54v1&image=1&size=thumb"
    },
    {
     "url": "/api/submissions/01a21e35-cc85-7140-b95f-c7dab24d8b1b/artifact.webp?phase=dev&v=19ec24556d2d8b54v1&image=2",
     "preview_url": "/api/submissions/01a21e35-cc85-7140-b95f-c7dab24d8b1b/artifact.webp?phase=dev&v=19ec24556d2d8b54v1&image=2&size=thumb"
    },
    {
     "url": "/api/submissions/01a21e35-cc85-7140-b95f-c7dab24d8b1b/artifact.webp?phase=dev&v=19ec24556d2d8b54v1&image=3",
     "preview_url": "/api/submissions/01a21e35-cc85-7140-b95f-c7dab24d8b1b/artifact.webp?phase=dev&v=19ec24556d2d8b54v1&image=3&size=thumb"
    }
   ]
  }
 }
}
```

### 5. swift-orca-68-9468 — 01a221df-035b-7048-bd64-a32443530f27

```json
{
 "rank": 5,
 "prize_rank": 5,
 "submission_id": "01a221df-035b-7048-bd64-a32443530f27",
 "handle": "swift-orca-68-9468",
 "title": "Civil Node",
 "received_at": "2026-11-28T11:16:33.237Z",
 "status": "finished",
 "ranked": true,
 "compliant": true,
 "prize_eligible": true,
 "values": {
  "judge": 965208,
  "judge_low": 953367,
  "judge_high": 977049,
  "valid": 1,
  "bytes": 1181077
 },
 "interval": {
  "level": "0.900000000",
  "low": "953367",
  "high": "977049"
 },
 "rank_range": {
  "best": 1,
  "worst": 1926
 },
 "result_sha256": "77d6d18e046253786847e383a5f171be23fd11501ca3329b481f2a82518b22c5",
 "judge": {
  "wins": 20,
  "draws": 0,
  "losses": 0,
  "matches": 20,
  "finalist": false,
  "provisional": true,
  "scrutinised": true,
  "artifact_sha256": "a70f1413f29814029370f5ce85ed3130d79e15ee65da24b63433dd78ee7aa53b",
  "artifact": {
   "media": "image",
   "url": "/api/submissions/01a221df-035b-7048-bd64-a32443530f27/artifact.webp?phase=dev&v=a70f1413f2981402v1",
   "preview_url": "/api/submissions/01a221df-035b-7048-bd64-a32443530f27/artifact.webp?phase=dev&v=a70f1413f2981402v1&size=thumb",
   "sha256": "a70f1413f29814029370f5ce85ed3130d79e15ee65da24b63433dd78ee7aa53b",
   "images": [
    {
     "url": "/api/submissions/01a221df-035b-7048-bd64-a32443530f27/artifact.webp?phase=dev&v=a70f1413f2981402v1",
     "preview_url": "/api/submissions/01a221df-035b-7048-bd64-a32443530f27/artifact.webp?phase=dev&v=a70f1413f2981402v1&size=thumb"
    },
    {
     "url": "/api/submissions/01a221df-035b-7048-bd64-a32443530f27/artifact.webp?phase=dev&v=a70f1413f2981402v1&image=1",
     "preview_url": "/api/submissions/01a221df-035b-7048-bd64-a32443530f27/artifact.webp?phase=dev&v=a70f1413f2981402v1&image=1&size=thumb"
    },
    {
     "url": "/api/submissions/01a221df-035b-7048-bd64-a32443530f27/artifact.webp?phase=dev&v=a70f1413f2981402v1&image=2",
     "preview_url": "/api/submissions/01a221df-035b-7048-bd64-a32443530f27/artifact.webp?phase=dev&v=a70f1413f2981402v1&image=2&size=thumb"
    }
   ]
  }
 }
}
```

### 6. meena1321 — 01a2028a-c99e-773d-93fe-14f922e7925c

```json
{
 "rank": 6,
 "prize_rank": 6,
 "submission_id": "01a2028a-c99e-773d-93fe-14f922e7925c",
 "handle": "meena1321",
 "title": "The Pre-Token Ledger — pre-token launch radar",
 "received_at": "2026-11-22T09:16:19.732Z",
 "status": "finished",
 "ranked": true,
 "compliant": true,
 "prize_eligible": true,
 "values": {
  "judge": 964424,
  "judge_low": 952432,
  "judge_high": 976415,
  "valid": 1,
  "bytes": 1524240
 },
 "interval": {
  "level": "0.900000000",
  "low": "952432",
  "high": "976415"
 },
 "rank_range": {
  "best": 1,
  "worst": 2092
 },
 "result_sha256": "75d220d317c623f54c1c8c07b6341483c3fd6a3690bcde175308d18f9b36e914",
 "judge": {
  "wins": 20,
  "draws": 0,
  "losses": 0,
  "matches": 20,
  "finalist": false,
  "provisional": true,
  "scrutinised": true,
  "artifact_sha256": "93aef5f9f4985aa8b3852d1f743b077acaa564ecfa3573c5e40bced198dc4c86",
  "artifact": {
   "media": "image",
   "url": "/api/submissions/01a2028a-c99e-773d-93fe-14f922e7925c/artifact.webp?phase=dev&v=93aef5f9f4985aa8v1",
   "preview_url": "/api/submissions/01a2028a-c99e-773d-93fe-14f922e7925c/artifact.webp?phase=dev&v=93aef5f9f4985aa8v1&size=thumb",
   "sha256": "93aef5f9f4985aa8b3852d1f743b077acaa564ecfa3573c5e40bced198dc4c86",
   "images": [
    {
     "url": "/api/submissions/01a2028a-c99e-773d-93fe-14f922e7925c/artifact.webp?phase=dev&v=93aef5f9f4985aa8v1",
     "preview_url": "/api/submissions/01a2028a-c99e-773d-93fe-14f922e7925c/artifact.webp?phase=dev&v=93aef5f9f4985aa8v1&size=thumb"
    },
    {
     "url": "/api/submissions/01a2028a-c99e-773d-93fe-14f922e7925c/artifact.webp?phase=dev&v=93aef5f9f4985aa8v1&image=1",
     "preview_url": "/api/submissions/01a2028a-c99e-773d-93fe-14f922e7925c/artifact.webp?phase=dev&v=93aef5f9f4985aa8v1&image=1&size=thumb"
    },
    {
     "url": "/api/submissions/01a2028a-c99e-773d-93fe-14f922e7925c/artifact.webp?phase=dev&v=93aef5f9f4985aa8v1&image=2",
     "preview_url": "/api/submissions/01a2028a-c99e-773d-93fe-14f922e7925c/artifact.webp?phase=dev&v=93aef5f9f4985aa8v1&image=2&size=thumb"
    },
    {
     "url": "/api/submissions/01a2028a-c99e-773d-93fe-14f922e7925c/artifact.webp?phase=dev&v=93aef5f9f4985aa8v1&image=3",
     "preview_url": "/api/submissions/01a2028a-c99e-773d-93fe-14f922e7925c/artifact.webp?phase=dev&v=93aef5f9f4985aa8v1&image=3&size=thumb"
    }
   ]
  }
 }
}
```

### 7. brisk-kestrel-93 — 01a21ffe-9679-7618-a857-17a7626756bf

```json
{
 "rank": 7,
 "prize_rank": 7,
 "submission_id": "01a21ffe-9679-7618-a857-17a7626756bf",
 "handle": "brisk-kestrel-93",
 "title": "Token Radar: 758 protocols in four named lanes, 305 farmable, everything set aside priced at",
 "received_at": "2026-11-28T02:31:48.081Z",
 "status": "finished",
 "ranked": true,
 "compliant": true,
 "prize_eligible": true,
 "values": {
  "judge": 963636,
  "judge_low": 951495,
  "judge_high": 975778,
  "valid": 1,
  "bytes": 1348607
 },
 "interval": {
  "level": "0.900000000",
  "low": "951495",
  "high": "975778"
 },
 "rank_range": {
  "best": 1,
  "worst": 2260
 },
 "result_sha256": "57556cc4c22015a4154651e5e08f46da9aaddd0f3f4d82ffb1902998fef0d2c2",
 "judge": {
  "wins": 20,
  "draws": 0,
  "losses": 0,
  "matches": 20,
  "finalist": false,
  "provisional": true,
  "scrutinised": true,
  "artifact_sha256": "f3b8b491721745ffc9f393e5740381dc543b6461df26f9eab7eb87a07fb41253",
  "artifact": {
   "media": "image",
   "url": "/api/submissions/01a21ffe-9679-7618-a857-17a7626756bf/artifact.webp?phase=dev&v=f3b8b491721745ffv1",
   "preview_url": "/api/submissions/01a21ffe-9679-7618-a857-17a7626756bf/artifact.webp?phase=dev&v=f3b8b491721745ffv1&size=thumb",
   "sha256": "f3b8b491721745ffc9f393e5740381dc543b6461df26f9eab7eb87a07fb41253",
   "images": [
    {
     "url": "/api/submissions/01a21ffe-9679-7618-a857-17a7626756bf/artifact.webp?phase=dev&v=f3b8b491721745ffv1",
     "preview_url": "/api/submissions/01a21ffe-9679-7618-a857-17a7626756bf/artifact.webp?phase=dev&v=f3b8b491721745ffv1&size=thumb"
    },
    {
     "url": "/api/submissions/01a21ffe-9679-7618-a857-17a7626756bf/artifact.webp?phase=dev&v=f3b8b491721745ffv1&image=1",
     "preview_url": "/api/submissions/01a21ffe-9679-7618-a857-17a7626756bf/artifact.webp?phase=dev&v=f3b8b491721745ffv1&image=1&size=thumb"
    },
    {
     "url": "/api/submissions/01a21ffe-9679-7618-a857-17a7626756bf/artifact.webp?phase=dev&v=f3b8b491721745ffv1&image=2",
     "preview_url": "/api/submissions/01a21ffe-9679-7618-a857-17a7626756bf/artifact.webp?phase=dev&v=f3b8b491721745ffv1&image=2&size=thumb"
    }
   ]
  }
 }
}
```

### 8. darren-mitch-vicente — 01a20be2-3757-747b-ac2c-00fd0088916b

```json
{
 "rank": 8,
 "prize_rank": 8,
 "submission_id": "01a20be2-3757-747b-ac2c-00fd0088916b",
 "handle": "darren-mitch-vicente",
 "title": "Open Lens",
 "received_at": "2026-11-24T04:48:24.398Z",
 "status": "finished",
 "ranked": true,
 "compliant": true,
 "prize_eligible": true,
 "values": {
  "judge": 962846,
  "judge_low": 950555,
  "judge_high": 975137,
  "valid": 1,
  "bytes": 585869
 },
 "interval": {
  "level": "0.900000000",
  "low": "950555",
  "high": "975137"
 },
 "rank_range": {
  "best": 1,
  "worst": 2394
 },
 "result_sha256": "f97b9623caf6f5d0043050f73db2d01059904d9cdc263c0ecb18f879824ea676",
 "judge": {
  "wins": 20,
  "draws": 0,
  "losses": 0,
  "matches": 20,
  "finalist": false,
  "provisional": true,
  "scrutinised": true,
  "artifact_sha256": "6eb21fc8ab2c2379d7ca704144a5ed6e1639c42d72fa490ac69f82112e0fbea0",
  "artifact": {
   "media": "image",
   "url": "/api/submissions/01a20be2-3757-747b-ac2c-00fd0088916b/artifact.webp?phase=dev&v=6eb21fc8ab2c2379v1",
   "preview_url": "/api/submissions/01a20be2-3757-747b-ac2c-00fd0088916b/artifact.webp?phase=dev&v=6eb21fc8ab2c2379v1&size=thumb",
   "sha256": "6eb21fc8ab2c2379d7ca704144a5ed6e1639c42d72fa490ac69f82112e0fbea0",
   "images": [
    {
     "url": "/api/submissions/01a20be2-3757-747b-ac2c-00fd0088916b/artifact.webp?phase=dev&v=6eb21fc8ab2c2379v1",
     "preview_url": "/api/submissions/01a20be2-3757-747b-ac2c-00fd0088916b/artifact.webp?phase=dev&v=6eb21fc8ab2c2379v1&size=thumb"
    },
    {
     "url": "/api/submissions/01a20be2-3757-747b-ac2c-00fd0088916b/artifact.webp?phase=dev&v=6eb21fc8ab2c2379v1&image=1",
     "preview_url": "/api/submissions/01a20be2-3757-747b-ac2c-00fd0088916b/artifact.webp?phase=dev&v=6eb21fc8ab2c2379v1&image=1&size=thumb"
    },
    {
     "url": "/api/submissions/01a20be2-3757-747b-ac2c-00fd0088916b/artifact.webp?phase=dev&v=6eb21fc8ab2c2379v1&image=2",
     "preview_url": "/api/submissions/01a20be2-3757-747b-ac2c-00fd0088916b/artifact.webp?phase=dev&v=6eb21fc8ab2c2379v1&image=2&size=thumb"
    }
   ]
  }
 }
}
```

### 9. reginaldwight — 01a210b0-1165-737b-8f9d-66fcdc1620db

```json
{
 "rank": 9,
 "prize_rank": 9,
 "submission_id": "01a210b0-1165-737b-8f9d-66fcdc1620db",
 "handle": "reginaldwight",
 "title": "Token Radar — category-calibrated launch values",
 "received_at": "2026-11-25T03:11:43.956Z",
 "status": "finished",
 "ranked": true,
 "compliant": true,
 "prize_eligible": true,
 "values": {
  "judge": 962846,
  "judge_low": 950555,
  "judge_high": 975137,
  "valid": 1,
  "bytes": 949677
 },
 "interval": {
  "level": "0.900000000",
  "low": "950555",
  "high": "975137"
 },
 "rank_range": {
  "best": 1,
  "worst": 2394
 },
 "result_sha256": "75d0c17daba2a1d693419a8b7e07a883db718108c875fc91027aeba35666768f",
 "judge": {
  "wins": 20,
  "draws": 0,
  "losses": 0,
  "matches": 20,
  "finalist": false,
  "provisional": true,
  "scrutinised": true,
  "artifact_sha256": "2a398f34b2ef117173a24d345d85cbb7e0e6956837a807690fbd9c246aa28975",
  "artifact": {
   "media": "image",
   "url": "/api/submissions/01a210b0-1165-737b-8f9d-66fcdc1620db/artifact.webp?phase=dev&v=2a398f34b2ef1171v1",
   "preview_url": "/api/submissions/01a210b0-1165-737b-8f9d-66fcdc1620db/artifact.webp?phase=dev&v=2a398f34b2ef1171v1&size=thumb",
   "sha256": "2a398f34b2ef117173a24d345d85cbb7e0e6956837a807690fbd9c246aa28975",
   "images": [
    {
     "url": "/api/submissions/01a210b0-1165-737b-8f9d-66fcdc1620db/artifact.webp?phase=dev&v=2a398f34b2ef1171v1",
     "preview_url": "/api/submissions/01a210b0-1165-737b-8f9d-66fcdc1620db/artifact.webp?phase=dev&v=2a398f34b2ef1171v1&size=thumb"
    },
    {
     "url": "/api/submissions/01a210b0-1165-737b-8f9d-66fcdc1620db/artifact.webp?phase=dev&v=2a398f34b2ef1171v1&image=1",
     "preview_url": "/api/submissions/01a210b0-1165-737b-8f9d-66fcdc1620db/artifact.webp?phase=dev&v=2a398f34b2ef1171v1&image=1&size=thumb"
    },
    {
     "url": "/api/submissions/01a210b0-1165-737b-8f9d-66fcdc1620db/artifact.webp?phase=dev&v=2a398f34b2ef1171v1&image=2",
     "preview_url": "/api/submissions/01a210b0-1165-737b-8f9d-66fcdc1620db/artifact.webp?phase=dev&v=2a398f34b2ef1171v1&image=2&size=thumb"
    },
    {
     "url": "/api/submissions/01a210b0-1165-737b-8f9d-66fcdc1620db/artifact.webp?phase=dev&v=2a398f34b2ef1171v1&image=3",
     "preview_url": "/api/submissions/01a210b0-1165-737b-8f9d-66fcdc1620db/artifact.webp?phase=dev&v=2a398f34b2ef1171v1&image=3&size=thumb"
    }
   ]
  }
 }
}
```

### 10. sudhan — 01a1ee4b-1a78-7733-a4ce-9aadcf7f61c0

```json
{
 "rank": 10,
 "prize_rank": 10,
 "submission_id": "01a1ee4b-1a78-7733-a4ce-9aadcf7f61c0",
 "handle": "sudhan",
 "title": "Token Radar: fitted launch pricing, 66 farm plans, a KPI strip and every one of 758 protocols accounted for",
 "received_at": "2026-11-18T10:54:21.808Z",
 "status": "finished",
 "ranked": true,
 "compliant": true,
 "prize_eligible": true,
 "values": {
  "judge": 962052,
  "judge_low": 949612,
  "judge_high": 974492,
  "valid": 1,
  "bytes": 450689
 },
 "interval": {
  "level": "0.900000000",
  "low": "949612",
  "high": "974492"
 },
 "rank_range": {
  "best": 1,
  "worst": 2491
 },
 "result_sha256": "09720ffa3d1a403ea7aefb9ae667343ccc5d444ecb6926c2123df5c0459cb28f",
 "judge": {
  "wins": 20,
  "draws": 0,
  "losses": 0,
  "matches": 20,
  "finalist": false,
  "provisional": true,
  "scrutinised": true,
  "artifact_sha256": "1f78ce519105c9643429c93fb6f53bd6f7cfe0cd70924ee9d17731a9bddfffcd",
  "artifact": {
   "media": "image",
   "url": "/api/submissions/01a1ee4b-1a78-7733-a4ce-9aadcf7f61c0/artifact.webp?phase=dev&v=1f78ce519105c964v1",
   "preview_url": "/api/submissions/01a1ee4b-1a78-7733-a4ce-9aadcf7f61c0/artifact.webp?phase=dev&v=1f78ce519105c964v1&size=thumb",
   "sha256": "1f78ce519105c9643429c93fb6f53bd6f7cfe0cd70924ee9d17731a9bddfffcd",
   "images": [
    {
     "url": "/api/submissions/01a1ee4b-1a78-7733-a4ce-9aadcf7f61c0/artifact.webp?phase=dev&v=1f78ce519105c964v1",
     "preview_url": "/api/submissions/01a1ee4b-1a78-7733-a4ce-9aadcf7f61c0/artifact.webp?phase=dev&v=1f78ce519105c964v1&size=thumb"
    },
    {
     "url": "/api/submissions/01a1ee4b-1a78-7733-a4ce-9aadcf7f61c0/artifact.webp?phase=dev&v=1f78ce519105c964v1&image=1",
     "preview_url": "/api/submissions/01a1ee4b-1a78-7733-a4ce-9aadcf7f61c0/artifact.webp?phase=dev&v=1f78ce519105c964v1&image=1&size=thumb"
    },
    {
     "url": "/api/submissions/01a1ee4b-1a78-7733-a4ce-9aadcf7f61c0/artifact.webp?phase=dev&v=1f78ce519105c964v1&image=2",
     "preview_url": "/api/submissions/01a1ee4b-1a78-7733-a4ce-9aadcf7f61c0/artifact.webp?phase=dev&v=1f78ce519105c964v1&image=2&size=thumb"
    }
   ]
  }
 }
}
```

