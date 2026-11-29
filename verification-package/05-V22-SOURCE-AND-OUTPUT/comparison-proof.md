# Bukti Perbandingan v2.1 vs v2.2 — Dihitung dari Output Reproduksi

**Metode:** skrip lokal membandingkan `board.json` v2.1 (Bagian 04, run1 — reproduksi baru 29 Nov 2026) melawan `board.json` v2.2 (folder ini, run1 — output Audit B malam yang sama, hash terverifikasi ulang), plus objek `proof` dari `data.js` kedua run. Semua angka di bawah berstatus **REPRODUCED** (dihitung malam ini dari output aktual), kecuali yang ditandai REPORTED.

## (a) Harga titik — IDENTIK 204/204
- Kedua board memuat 204 baris dengan himpunan slug yang sama.
- `implied_value_usd` per slug: **204 dari 204 identik, 0 berbeda.** Tidak ada satu pun slug yang harganya berubah.
- Ini mereplikasi klaim lama E3/DECISION ("harga titik byte-identik 204/204") — kini terbukti dari output segar, bukan dokumen.

## (b) Ranking — IDENTIK 204/204
- `rank` per slug: **204 dari 204 sama, 0 berbeda.** Urutan peringkat kedua versi persis sama.

## (c) Lebar interval
Dua ukuran berbeda — jangan dicampur:
1. **Lebar band per baris di board aktual** (median `log10(implied_high / implied_low)` atas 204 baris board.json; field `implied_low`/`implied_high` memang ada di board.json kedua versi) — REPRODUCED:
   - v2.1: **1,8491 dex**
   - v2.2: **1,9786 dex**
2. **Lebar band pada uji buta cross-validation** (`proof.medWidth` dari data.js, band fold latih atas protokol uji) — REPRODUCED dari output malam ini:
   - v2.1: **1,9098348 dex**
   - v2.2: **2,0435232 dex**
   - Angka arsip lama (EXPERIMENT-RESULTS E3 / DECISION): 1,910 → 2,0435 dex — **COCOK** dengan hitungan ulang ini; untuk angka (2) status arsip naik dari REPORTED menjadi terverifikasi.

## (d) Coverage proof — angka yang dicetak board masing-masing versi
Dari objek `proof` di `data.js` hasil reproduksi (inilah angka yang dirender dashboard ke board; REPRODUCED):
| Ukuran | v2.1 | v2.2 |
|---|---|---|
| `coverage` (cakupan interval pada uji buta 5-fold) | **0,784 (78,4%)** | **0,808 (80,8%)** |
| `medianErr` | 3,6547647 (×3,65) | 3,6547647 (×3,65) — identik |
| `within2` | 0,328 | 0,328 — identik |
| `baselineMedianErr` (naif) | 4,8777771 | 4,8777771 — identik |
| `medWidth` | 1,9098348 dex | 2,0435232 dex |
| `n` / `folds` | 125 / 5 | 125 / 5 |

- Bukti perubahan coverage 78,4% → 80,8%: selisihnya murni dari `BAND_CAL = 1,07` di `band()` (lihat patch) — error titik, within2, dan baseline tidak bergerak sama sekali, konsisten dengan perubahan yang hanya menskalakan interval.
- Label yang dinyatakan board: target 80%. v2.1 terukur 78,4% (di bawah labelnya sendiri); v2.2 terukur 80,8% (memenuhi label). Screenshot board v2.2 mencetak 81% (pembulatan tampilan) — REPORTED dari pembacaan blind test 29 Nov atas screenshot repo.

## Kesimpulan terukur (tanpa tafsir server)
Perubahan v2.2 terhadap v2.1, sebatas yang bisa dibuktikan dari output: **harga titik sama, ranking sama, error sama; interval ±0,13 dex lebih lebar (band board) dan cakupan uji buta naik 78,4% → 80,8%.** Tidak ada angka di sini yang mengatakan apa pun tentang penilaian juri server.
