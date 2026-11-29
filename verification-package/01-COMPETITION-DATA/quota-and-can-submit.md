# Kuota & can_submit — bukti per timestamp (TIDAK dicampur antarwaktu)
- Paket: 01-COMPETITION-DATA/quota-and-can-submit.md | Disusun: 2026-11-29 21:22:08 WIB | Status akses: tersedia

## A. TERBARU — pull segar 2026-11-29 21:22:08 WIB (VERIFIED, HTTP 200)
- Endpoint: GET https://make.fun/api/competitions/token-radar-01/quota (x-api-key akun sendiri; nilai tidak dicatat)
- Respons mentah utuh tersimpan di competition-latest.json kunci "quota". Nilai intinya:
  - can_submit: **True**
  - entries_made: 3 | entries_kept: 2
  - hard_limit: max 40, left 38
  - day: cap 5, taken 0, left 5, resets_at 2026-11-30T00:00:00.000Z
  - note server (verbatim): "Some entries are left for this account (account reputation), though how many is not told. The limit is not fixed for good: the site weighs every account again from time to time, and a total it lowered rises at once when a new weighing no longer holds the account to it, at no time it tells in advance. No step the account can take raises it."

## B. Riwayat terdokumentasi (tiap baris = satu file ringkasan watch; sumber per baris)
| Waktu tarik (WIB) | can_submit | made | kept | hard limit left | day left | File sumber (di 02-… tidak; arsip asal: goals/make-fun-bounty-entries/hidden_files/) |
|---|---|---|---|---|---|---|
| 2026-11-19 04:02 | False | 3 | 2 | 17 | 3 | token-radar-quota-watch-2026-11-19-0402.json |
| 2026-11-19 10:01 | False | 3 | 2 | 17 | 3 | token-radar-quota-watch-2026-11-19-1001.json |
| 2026-11-20 04:01 | False | 3 | 2 | 17 | 3 | token-radar-quota-watch-2026-11-20-0401.json |
| 2026-11-20 10:01 | False | 3 | 2 | 17 | 3 | token-radar-quota-watch-2026-11-20-1001.json |
| 2026-11-20 16:01 | False | 3 | 2 | 17 | 3 | token-radar-quota-watch-2026-11-20-1601.json |
| 2026-11-20 22:10 | False | 3 | 2 | 17 | 3 | token-radar-quota-watch-2026-11-20-2201.json |
| 2026-11-21 04:01 | False | 3 | 2 | 17 | 3 | token-radar-quota-watch-2026-11-21-0401.json |
| 2026-11-21 10:02 | False | 3 | 2 | 17 | 3 | token-radar-quota-watch-2026-11-21-1001.json |
| 2026-11-21 16:01 | True | 3 | 2 | 37 | 5 | token-radar-quota-watch-2026-11-21-1601.json |
| 2026-11-21 22:01 | True | 3 | 2 | 37 | 5 | token-radar-quota-watch-2026-11-21-2201.json |
| 2026-11-22 04:01 | True | 3 | 2 | 37 | 5 | token-radar-quota-watch-2026-11-22-0401.json |
| 2026-11-22 10:01 | True | 3 | 2 | 37 | 5 | token-radar-quota-watch-2026-11-22-1001.json |
| 2026-11-22 16:11 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-22-1601.json |
| 2026-11-22 22:02-22:11 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-22-2201.json |
| 2026-11-23 04:02-04:05 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-23-0401.json |
| 2026-11-23 10:01-10:08 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-23-1001.json |
| 2026-11-23 16:01-16:05 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-23-1601.json |
| 2026-11-23 22:02 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-23-2201.json |
| 2026-11-24 04:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-24-0401.json |
| 2026-11-24 10:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-24-1001.json |
| 2026-11-24 16:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-24-1601.json |
| 2026-11-24 22:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-24-2201.json |
| 2026-11-25 04:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-25-0401.json |
| 2026-11-25 10:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-25-1001.json |
| 2026-11-25 16:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-25-1601.json |
| 2026-11-25 22:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-25-2201.json |
| 2026-11-26 04:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-26-0401.json |
| 2026-11-26 10:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-26-1001.json |
| 2026-11-26 16:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-26-1601.json |
| 2026-11-26 22:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-26-2201.json |
| 2026-11-27 04:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-27-0401.json |
| 2026-11-27 10:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-27-1001.json |
| 2026-11-27 16:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-27-1601.json |
| 2026-11-27 22:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-27-2201.json |
| 2026-11-28 04:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-28-0401.json |
| 2026-11-28 10:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-28-1001.json |
| 2026-11-28 16:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-28-1601.json |
| 2026-11-28 22:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-28-2201.json |
| 2026-11-29 04:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-29-0401.json |
| 2026-11-29 10:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-29-1001.json |
| 2026-11-29 16:01 | True | 3 | 2 | 38 | 5 | token-radar-quota-watch-2026-11-29-1601.json |

## C. Titik awal seri (REPORTED — dokumen, bukan file watch)
- 18 Nov 2026 21:54 WIB: can_submit = **false** (kuota reputasi). Sumber: ~/workspace/makefun/token-radar-handover/github/recovery-token-radar-DECISION.md §tabel syarat (baris "can_submit=no (reputasi) per 21:54 WIB") + acuan pembuka ~/workspace/makefun/quota-watch-log.md baris 5. Label: REPORTED dari dokumen internal; file ringkasan watch pertama baru ada 19 Nov 04:02 WIB (false, lihat tabel B).
- Transisi false→true pertama dalam seri file: **21 Nov 2026 16:01 WIB** (lihat tabel B + log kuota baris 18: dua kit lokal melaporkan angka server identik; catatan server: limit ditimbang ulang berkala, tanpa pemberitahuan).
- 29 Nov 2026 16:01 WIB: true (file token-radar-quota-watch-2026-11-29-1601.json) — konsisten dengan catatan MASTER-OVERVIEW.md baris 38.
- CATATAN INTEGRITAS: angka "hard limit left" berubah antarwaktu (17 → 37 → 38) karena penimbangan ulang server, BUKAN karena tindakan akun; tidak ada submission apa pun yang dibuat pada periode ini (entries_made tetap 3 di semua baris).
