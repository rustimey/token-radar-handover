# Diff v2.1 → v2.2 — Commit & File Berubah

- v2.1: repo `~/workspace/makefun/token-radar-v2/`, commit `1a6e00b9cd6f319069c52875586b2dce509858c0` (submission aktif `01a1e8b6-…`).
- v2.2: repo `~/workspace/makefun/token-radar-v22-scratch/`, commit `16bf39e41b8ac756b011ddd8f44cf3d5860c7544` (tidak pernah disubmit; kampanye ditutup Keputusan G2 Tommy 18 Nov 2026 — lihat `token-radar-v22-ARCHIVE.md`).
- Diff lengkap apa adanya: `diff-v21-to-v22.patch` di folder ini (`diff -ruN --exclude=.git` antar kedua repo, 284 baris, dihasilkan 29 Nov 2026).
- Total file berubah: **6** — 3 file teks + 3 screenshot biner. Semua file lain (main.ts, dashboard/index.html, vendor/makefun-board.ts, LICENSE, dll.) byte-identik antar kedua repo.

## Per file
1. **dashboard/00-model.js** (23.724 → 23.733 byte)
   - `BAND_CAL = 1,07`: offset log interval di `band()` diskalakan ×1,07 — `return [10^(lp + lo·BAND_CAL), 10^(lp + hi·BAND_CAL)]` (sebelumnya tanpa skala). Ini satu-satunya perubahan MESIN model.
   - Komentar header diperbarui menyatakan aturan baru: family berkomponen traded < 4 tidak mendapat shift sama sekali + skala BAND_CAL. Selebihnya pemadatan komentar; rumus fit, `tradedSet()`, `selectConfig()`, screening tidak berubah.
2. **dashboard/app.js** (22.147 → 22.170 byte)
   - Scatter plot 125 traded comps dipindah ke dalam lipatan screenshot detail (rentang Y 584–749; visibilitas 0% → 100%).
   - Pengungkapan aturan lantai-4: teks penjelasan + penanda `*` pada tepat 115 baris ber-family n<4 ("priced on the global curve alone").
3. **dashboard/app.css** (5.596 byte, ukuran sama)
   - Kosmetik kecil saja (antara lain `.dstat b` 21px → 18px menurut pembacaan blind test 29 Nov).
4. **screenshots/1-board.png** (373.549 → 380.741 byte), **2-detail.png** (309.134 → 253.552 byte), **3-screen.png** (364.576 → 369.979 byte)
   - Render ulang dari dashboard v2.2 (board mencetak cakupan 81%, scatter terlihat di detail). Hash SHA-256 masing-masing tercatat di patch sebagai "Binary files differ"; hash penuh ada di AUDIT/INDEKS review (folder audit 29 Nov) — nilai v2.1: 1-board `1b6150c9…`, v2.2: 1-board `a879fef2…` (dihitung ulang 29 Nov 2026 malam ini dari file repo).

Ringkasan perubahan per file di atas diselaraskan dari tiga sumber: patch itu sendiri, `EXPERIMENT-RESULTS.csv` baris E3, dan `token-radar-v22-ARCHIVE.md` ("Bukti yang dicapai v2.2"). Klaim terukur E3 — cakupan 78,4% → 80,8%, lebar median 1,910 → 2,0435 dex, median error tetap ×3,6548, harga titik identik 204/204 — **diverifikasi ulang malam ini** di `comparison-proof.md` folder ini (status: REPRODUCED).
