# Reproduksi Lokal v2.1 — 2 Run (29 Nov 2026)

**Label:** REPRODUCED — dijalankan ulang malam ini, 29 Nov 2026 ±21:21 WIB, dari repo yang tidak diubah.
Repo v2.1: `~/workspace/makefun/token-radar-v2/`, commit `1a6e00b9cd6f319069c52875586b2dce509858c0` (git status bersih sebelum & sesudah; output ditulis ke folder paket ini, BUKAN ke repo).

## Input
- Snapshot kit: `~/workspace/makefun/kit-fresh-2026-11-18/token-radar-01-kit/input/snapshot.json`
- SHA-256 snapshot: `42a71213519479f3a180cc5010cbbf6bd18a2447fa0ad29e4c5122b6c9184393` (dihitung ulang malam ini; identik dengan yang dipakai Audit B untuk v2.2)
- Snapshot `as_of`: 2026-11-14; 758 protokol; watchlist 40.

## Perintah (persis, dua kali — hanya folder output yang berbeda)
```
cd ~/workspace/makefun/token-radar-v2
MAKEFUN_OUTPUT_DIR=<paket>/04-V21-SOURCE-AND-OUTPUT/run1 node main.ts --input <snapshot kit>
MAKEFUN_OUTPUT_DIR=<paket>/04-V21-SOURCE-AND-OUTPUT/run2 node main.ts --input <snapshot kit>
```
- Node: v24.22.1 (lokal; harness server memakai Node 22 — lihat catatan di bawah).
- Output stdout kedua run, identik: `launch radar: 204 rows, 138 screened out, proof median error x3.65 over 125 traded`
- Durasi dinding: run1 424 ms, run2 394 ms.

## Hasil — SHA-256
| File | Run 1 | Run 2 | Ukuran |
|---|---|---|---|
| board.json | `09c122d5f32743a7881fd2aedd643dd8ec3e543e82ae4ef6400502d78ed3ed8c` | `09c122d5f32743a7881fd2aedd643dd8ec3e543e82ae4ef6400502d78ed3ed8c` | 264.660 byte |
| dossier.json | `e5abae2584ab125ab2e55f7b72130e67c8c4533de33403a325de8d17677b9265` | `e5abae2584ab125ab2e55f7b72130e67c8c4533de33403a325de8d17677b9265` | 1.450.170 byte |

`diff -rq` atas SELURUH direktori run1 vs run2 (board.json, data.js, dossier.json, dashboard/, screenshots/): **byte-identik, tanpa satu pun perbedaan.**

## Perbandingan dengan artefak server
- SHA artefak server yang tercatat untuk submission v2.1 `01a1e8b6-…` (RAW-DATA.json, `scores[0].judge.artifact_sha256`, paket handover): `e5abae2584ab125ab2e55f7b72130e67c8c4533de33403a325de8d17677b9265`, `artifact_bytes` 1.450.170.
- **dossier.json lokal malam ini COCOK PERSIS dengan artefak server** — hash sama DAN ukuran sama (1.450.170 byte). Artinya reproduksi lokal v2.1 malam ini menghasilkan byte yang identik dengan dossier yang dinilai server pada 17 Nov 2026.
- Catatan kejujuran: kecocokan ini terjadi walaupun Node lokal v24.22.1 ≠ Node 22 harness — program hanya memakai stdlib dan aritmetika deterministik, dan buktinya hash dossier (yang memuat seluruh source dashboard + screenshot) sama. board.json tidak punya hash server pembanding di paket (server hanya menerbitkan hash dossier), jadi untuk board.json yang terbukti adalah run1 = run2.
