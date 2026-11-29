# REGISTER PEMERIKSAAN RESMI — Token Radar (token-radar-01)

Disusun 29 Nov 2026 dari: RAW-DATA.json (objek submission server), log kit check lokal, AUDIT-B-V22.md, recovery-token-radar-DECISION.md, EXECUTION-LOGS.txt (folder 09). Label: VERIFIED = ada bukti primer · REPORTED = hanya dokumen internal.

## A. Pemeriksaan yang PERNAH dilakukan + hasilnya

| # | Pemeriksaan | Objek | Tanggal | Hasil | Bukti / sumber |
|---|---|---|---|---|---|
| 1 | Kit check lokal pra-submit (kit versi saat itu) | v2.1 repo + bundle transcript | 17 Nov 2026 | **PASS** — check ok:true, failed:[] (profil 29/29 sebagaimana dicatat saat itu) | MASTER-OVERVIEW.md / ENTRY-IDENTITY.csv (paket handover); dikonfirmasi tidak langsung oleh diterimanya submission |
| 2 | Transcript gate SERVER | v2.1 (submission 01a1e8b6-4451-7366-9960-89a636c023ab) | 17 Nov 2026 | **LOLOS** — entry ter-grade; authorship server: 985 baris terhitung, 600 authored (60,9%), reproduces diterima | RAW-DATA.json (folder 03): objek submission, runs grade finished 17 Nov 08:53–08:54 UTC, authorship summary |
| 3 | Sealed gate SERVER (7 baris: dashboard_files, board_file, sorted_by_value, coverage, farm_steps, screenshots, dossier_matches) | v2.1 | 17 Nov 2026 | **valid = 1** — dossier 1.450.170 byte, SHA-256 e5abae25… tercatat di status API | RAW-DATA.json (folder 03) |
| 4 | Dev judge heat SERVER | v2.1 | 17 Nov 2026 | Rate **94,8037%**, 20-0-0, SE 0,9076, interval 90% [93,3107 ; 96,2967] | RAW-DATA.json scores[0].judge.heat (20 match, 40 call) |
| 5 | Kit check lokal scratch, kit TERBARU saat itu | v2.2 (commit 16bf39e) | 18 Nov 2026 21:49–21:57 WIB (prep read-only berizin Tommy) | Semua check repo PASS; satu-satunya FAIL = `transcripts_present` (item at-submission, profil sama dengan v2.1 yang diterima) | recovery-token-radar-DECISION.md §1 |
| 6 | Audit transcript lokal (3 sesi) | Set sesi v2.1×2 + v2.2 | 18 Nov 2026 | in_window PASS (593 timestamp); thinking_reproduces PASS 59,4% (586/986); thinking_fresh = catatan saja | recovery-token-radar-DECISION.md §2 |
| 7 | Kit check lokal, kit-fresh-2026-11-18, Varian A (tanpa transkrip) | v2.2 scratch | 29 Nov 2026 21:02 WIB | **5 PASS, 1 FAIL, 15 SKIP, 3 at-submission** — FAIL satu-satunya `transcripts_present`; PASS: competition_open, snapshot, license_osi, entrypoint, repo_created_after_open | kit-check-no-transcripts-2026-11-29.txt (folder 09) |
| 8 | Kit check lokal, Varian B (tar sesi lepas) | v2.2 scratch | 29 Nov 2026 | FAIL `transcripts_present` — "no manifest.json at the archive root" (tar lepas bukan bundle sah) | kit-check-with-loose-sessions-2026-11-29.txt (folder 09) |
| 9 | Kit check lokal, Varian C (3 sesi asli sebagai direktori) | v2.2 scratch | 29 Nov 2026 21:02 WIB | **12 PASS, 2 FAIL, 7 SKIP, 3 at-submission** — FAIL: `thinking_priced` (usage tidak melekat di mode lepas) + `transcripts_run_record` (tanpa manifest); rincian per check di folder 07 | kit-check-transcripts-dir-2026-11-29.txt (folder 09); AUDIT-B §1–§2 |
| 10 | Reproduksi deterministik lokal 2× | v2.2 | 29 Nov 2026 | board.json + dossier.json **byte-identik** kedua run (SHA-256 tercatat di AUDIT-B §4) | AUDIT-B-V22.md §4 |
| 11 | Reproduksi deterministik lokal 2× | v2.1 | 29 Nov 2026 | Byte-identik kedua run (folder 04 paket ini) | Bagian 04 paket verifikasi ini |
| 12 | Status/quota pull SERVER (read-only) | Akun + v2.1 | berkala; terakhir 29 Nov 2026 21:03 WIB | v2.1 tidak berubah sejak 17 Nov (updated_at 17 Nov 09:03:47 UTC); rank #356/22.735; garis screening 94,5810%; can_submit: false pada 18 Nov → true lagi pada bacaan 29 Nov 16:01 WIB (status saja) | AUDIT-A-C-V21.md; folder 01/02 paket ini |

## B. Yang GAGAL (dengan klasifikasi)

| Pemeriksaan | Objek | Klasifikasi |
|---|---|---|
| `transcripts_present` tanpa `--transcripts` (Varian A) | v2.2 | Item at-submission — bukan cacat repo; akan dinilai pada bundle produksi |
| `transcripts_present` pada tar lepas (Varian B) | v2.2 | Artefak format — tar lepas memang bukan bundle |
| `thinking_priced` mode lepas (Varian C) | v2.2 | Artefak mode lepas — baris usage terbukti ADA di muse.db (folder 07), tetapi ekspor `--muse-usage` segar 3 baris belum diproduksi |
| `transcripts_run_record` mode lepas (Varian C) | v2.2 | Artefak mode lepas — manifest/run record hanya ada pada bundle produksi |

Tidak ada kegagalan substansi repo pada check mana pun yang pernah dijalankan untuk v2.1 maupun v2.2.

## C. Yang DILEWATI / SKIP by design

| Item | Alasan |
|---|---|
| `thinking_committed` | Hanya dapat dinilai pada entry bertanda tangan submit ("the entry is not signed"); di luar mandat read-only. Status: UNVERIFIED, bukan FAIL |
| `thinking_fresh` | Turun sebagai CATATAN menurut teks aturan sendiri (90,7% ter-anchor; sesi v2.2 tanpa baris anchor penuh) — bukan penolakan, tidak memotong hadiah |
| prerequisites & committed_secret pada check lokal | Di luar wewenang check / tanpa --dotenv (SKIP tercatat di log Varian A) |
| strategy_note | Tidak diminta kompetisi ini |
| repo_public | Entry jalur source-bundle |

## D. Yang BELUM PERNAH dilakukan

| Item | Status |
|---|---|
| Transcript gate SERVER untuk v2.2 | **BELUM PERNAH** — hanya dapat terjadi lewat submission, yang berada di luar mandat |
| Produksi bundle transcript v2.2 | **BELUM DIPRODUKSI** — dan menurut audit 29 Nov belum dapat diproduksi secara sah dari file sesi yang ada (blocker system prompt + rantai induk; folder 07 §6) |
| Ekspor usage segar (3 baris, memuat sesi v2.2) | **BELUM ADA** — data ada di muse.db, file ekspor belum dibuat |
| Final heat / screening final | Belum berjalan — dipatok saat deadline 14 Des 2026 10:00 UTC |
| Finalist review (top-5) | Belum — hanya bila entry masuk 5 besar final |
| Pemeriksaan ulang server beberapa jam pasca-submit untuk v2.2 | Tidak berlaku — tidak ada submission v2.2 |

## E. Pemeriksaan resmi yang GAGAL di kompetisi lain (konteks, bukan Token Radar)
Tidak dicampur ke register ini. (Kegagalan ni28 v4/v5 akibat impor PIL di harness stdlib-only adalah kompetisi news-image, bukan Token Radar, dan tidak memengaruhi register di atas.)
