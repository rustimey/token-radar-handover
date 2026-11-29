# Perhitungan screening resmi — token-radar-01 (per timestamp, tidak dicampur)
- Paket: 01-COMPETITION-DATA/screening-calculation.md | Disusun: 2026-11-29 21:22:08 WIB | Status akses: tersedia

## Aturan resmi (VERIFIED — teks kit)
Sumber: ~/workspace/makefun/token-radar-handover/github/RULES.txt, bagian Heats: garis duduk di peringkat 40 — "the larger of 4 times the last paid place and 32, among the rated entries' interval lows" — dan **"An entry whose interval's high reaches the 40th-best low goes on"**; yang high-nya kurang dari garis "is screened out: it plays no final game and is never paid." Jadi uji lolos memakai interval HIGH entry vs interval-low terbaik ke-40. Garis dihitung ulang dari field FINAL saat deadline (14 Des 2026 10:00 UTC); angka di bawah adalah nilai per timestamp tarik masing-masing, BUKAN garis final.

## Perhitungan pada pull terbaru — 2026-11-29 21:22:08 WIB (VERIFIED dari competition-latest.json)
- Garis (low ke-40 di antara 22741 entry rated): micro 945810 = **94.5810%** (pemegang peringkat #40: @sprydd, rate 95.8843%)
- v2.1 interval: low 93.3107% | rate 94.8037% | high 96.2967%
- Uji resmi: high − garis = 96.2967 − 94.5810 = **+1.7157 pt → LOLOS pada snapshot ini**
- Sebagai konteks (BUKAN uji resmi): low − garis = -1.2703 pt; rate − garis = +0.2227 pt
- Jarak rate ke cutoff hadiah dev pada timestamp yang sama: TOP 5 #5 96.5208% (rate kita − cutoff = −1.7171 pt, kita di bawahnya); TOP 10 #10 96.2052% (rate kita − cutoff = −1.4015 pt)

## Pergerakan garis dari snapshot mentah yang tersedia (semua dihitung ulang dari file di 02-LEADERBOARD-SNAPSHOTS/)
| Timestamp (WIB) | Garis (low ke-40) | Label | Sumber |
|---|---|---|---|
| 2026-11-19 10:01 | 94.0016% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-19-1001-lb.json |
| 2026-11-19 22:01 | 94.0016% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-lb-20261119-2201.json |
| 2026-11-20 04:01 | 94.0016% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-lb-20261120-0401.json |
| 2026-11-20 10:01 | 94.0016% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-20-1001-lb.json |
| 2026-11-20 16:01 | 94.0990% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-20-1601-lb.json |
| 2026-11-21 04:01 | 94.0990% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-21-0401-lb.json |
| 2026-11-21 10:01 | 94.1960% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-21-1001-lb.json |
| 2026-11-21 16:01 | 94.0990% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-21-1601-lb.json |
| 2026-11-21 22:01 | 94.1960% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-21-2201-lb.json |
| 2026-11-22 04:01 | 94.1960% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-22-0401-lb.json |
| 2026-11-22 10:01 | 94.1960% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-22-1001-lb.json |
| 2026-11-23 13:13 | 94.2927% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-23-1313/lb-token-radar-01.json |
| 2026-11-23 19:13 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-23-1913/lb-token-radar-01.json |
| 2026-11-23 22:01 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-23-2201-lb.json |
| 2026-11-24 01:13 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-24-0113/lb-token-radar-01.json |
| 2026-11-24 04:01 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-24-0401-lb.json |
| 2026-11-24 07:13 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-24-0713/lb-token-radar-01.json |
| 2026-11-24 10:01 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-24-1001-lb.json |
| 2026-11-24 13:13 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-24-1313/lb-token-radar-01.json |
| 2026-11-24 16:01 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-24-1601-lb.json |
| 2026-11-24 19:13 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-24-1913/lb-token-radar-01.json |
| 2026-11-24 22:01 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-24-2201-lb.json |
| 2026-11-25 01:13 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-25-0113/lb-token-radar-01.json |
| 2026-11-25 04:01 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-25-0401-lb.json |
| 2026-11-25 07:13 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-25-0713/lb-token-radar-01.json |
| 2026-11-25 10:01 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-25-1001-lb.json |
| 2026-11-25 13:13 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-25-1313/lb-token-radar-01.json |
| 2026-11-25 16:01 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-25-1601-lb.json |
| 2026-11-25 19:13 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-25-1913/lb-token-radar-01.json |
| 2026-11-25 22:01 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-25-2201-lb.json |
| 2026-11-26 01:13 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-26-0113/lb-token-radar-01.json |
| 2026-11-26 04:01 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-26-0401-lb.json |
| 2026-11-26 07:13 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-26-0713/lb-token-radar-01.json |
| 2026-11-26 10:01 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-26-1001-lb.json |
| 2026-11-26 13:13 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-26-1313/lb-token-radar-01.json |
| 2026-11-26 16:01 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-26-1601-lb.json |
| 2026-11-26 19:13 | 94.4852% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-26-1913/lb-token-radar-01.json |
| 2026-11-26 22:01 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-26-2201-lb.json |
| 2026-11-27 01:13 | 94.5810% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-27-0113/lb-token-radar-01.json |
| 2026-11-27 04:01 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-27-0401-lb.json |
| 2026-11-27 07:13 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-27-0713/lb-token-radar-01.json |
| 2026-11-27 10:01 | 94.3891% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-27-1001-lb.json |
| 2026-11-27 13:13 | 94.5810% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-27-1313/lb-token-radar-01.json |
| 2026-11-27 16:01 | 94.5810% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-27-1601-lb.json |
| 2026-11-27 19:13 | 94.5810% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-27-1913/lb-token-radar-01.json |
| 2026-11-27 22:01 | 94.5810% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-27-2201-lb.json |
| 2026-11-28 01:13 | 94.5810% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-28-0113/lb-token-radar-01.json |
| 2026-11-28 04:01 | 94.5810% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-28-0401-lb.json |
| 2026-11-28 07:13 | 94.5810% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-28-0713/lb-token-radar-01.json |
| 2026-11-28 10:01 | 94.5810% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-28-1001-lb.json |
| 2026-11-28 13:13 | 94.5810% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-28-1313/lb-token-radar-01.json |
| 2026-11-28 16:01 | 94.5810% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-28-1601-lb.json |
| 2026-11-28 19:13 | 94.5810% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-28-1913/lb-token-radar-01.json |
| 2026-11-28 22:01 | 94.4852% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-28-2201-lb.json |
| 2026-11-29 01:13 | 94.4852% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-29-0113/lb-token-radar-01.json |
| 2026-11-29 04:01 | 94.5810% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-29-0401-lb.json |
| 2026-11-29 07:13 | 94.5810% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-29-0713/lb-token-radar-01.json |
| 2026-11-29 10:01 | 94.5810% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-29-1001-lb.json |
| 2026-11-29 13:13 | 94.5810% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-29-1313/lb-token-radar-01.json |
| 2026-11-29 16:01 | 94.5810% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/token-radar-quota-watch-2026-11-29-1601-lb.json |
| 2026-11-29 19:13 | 94.5810% | VERIFIED (dihitung dari file mentah) | 02-LEADERBOARD-SNAPSHOTS/entry-watch/2026-11-29-1913/lb-token-radar-01.json |
| 2026-11-29 21:22 | 94.5810% | VERIFIED (dihitung dari file mentah) | 01-COMPETITION-DATA/competition-latest.json (leaderboard_rows) / arsip 02/lb-token-radar-01-2026-11-29-2122-fresh-pull.json |
| 2026-11-18 21:54 | 94,0016% | REPORTED (dokumen/log internal; file leaderboard mentah 18 Nov tidak ada di arsip) | ~/workspace/makefun/quota-watch-log.md baris 5 + EXPERIMENT-RESULTS.csv E4 (paket handover) |

## Catatan integritas
- Garis bergerak NON-monoton dalam seri (pernah naik ke 95,6401% pada 22–23 Nov lalu turun kembali ke 94,5810% pada 29 Nov) karena field dan himpunan rated berubah; jangan membaca satu arah tren dari dua titik saja.
- Nilai garis pada deadline = UNKNOWN dari data yang tersedia; tidak ada proyeksi di file ini.
