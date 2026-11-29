# Blind Test Tambahan — Token Radar "Launch Radar" (reviewer independen, lokal, read-only)

- Tanggal/waktu penilaian: 2026-11-29 21:02 WIB (29 Nov 2026 14:02 UTC)
- Reviewer: subagent reviewer independen (Kimo Asisten), buta terhadap pemetaan versi.
- Batasan kerja: lokal dan read-only. Tidak ada submission, tidak ada pemakaian kuota, tidak ada tanda tangan wallet, tidak ada transaksi, tidak ada perubahan file selain laporan ini.
- Kriteria resmi judge make.fun (urut kepentingan): (1) working radar — cakupan watchlist, ranking pre-token by implied value, screenshot & kode sepakat; (2) value model — implied value dari figur snapshot sendiri (TVL, growth 7d, umur), bukan daftar hardcoded, memisahkan traded vs pre-token; (3) farm plans — langkah konkret + biaya + waktu; (4) dashboard sebagai page — sortable/filterable, terbaca sekilas, detail per protokol; (5) looks made — palet, spacing, tipografi.
- Aturan skor: tiap call, pemenang = 0.5 + margin/10, yang kalah = sisanya; skor game = rerata dua call.

## Pengacakan label A/B (didokumentasikan)

- Perintah yang dijalankan: `shuf -e heads tails -n 1` → hasil: **heads**.
- Aturan yang dinyatakan sebelum lemparan: heads = Versi P menjadi "A"; tails = Versi Q menjadi "A".
- Hasil pemetaan disimpan tertutup sampai section UNBLIND di paling bawah laporan ini. Selama penilaian, kedua versi hanya disebut A dan B.

## Materi yang dibaca (kedua versi, lengkap)

Per versi: `main.ts` (3,781 B — identik byte-for-byte antar kedua versi, terverifikasi via diff tanpa output), `dashboard/00-model.js` (A: 23,724 B; B: 23,733 B), `dashboard/app.js` (A: 22,147 B; B: 22,170 B), `dashboard/app.css` (5,596 B keduanya), `dashboard/index.html` (482 B, identik), dan 3 screenshot yang dibaca sebagai gambar: `screenshots/1-board.png` (A: 373,549 B; B: 380,741 B), `screenshots/2-detail.png` (A: 309,134 B; B: 253,552 B), `screenshots/3-screen.png` (A: 364,576 B; B: 369,979 B). Diff source penuh antar versi juga dibaca. Tidak ada keterbatasan baca gambar — semua screenshot terbaca sebagai gambar.

## Perbedaan nyata yang ditemukan dari file (bukan dari klaim siapa pun)

1. **Kalibrasi interval.** Di `band()` pada 00-model.js, B mengalikan offset log interval dengan konstanta baru `BAND_CAL = 1.07`, dengan komentar alasannya: band mentah mencakup 78.4% aktual buta terhadap klaim 80%. A tidak punya skala ini. Bukti di screenshot board: A mencetak cakupan buta **78%** terhadap labelnya sendiri "(target 80%)" dan lebar median 1.91 dex; B mencetak **81%** dan lebar median 2.04 dex, dan catatan metodenya menyatakan skala x1.07 secara eksplisit. Nilai titik identik (mis. rank #1 $95.2M di kedua board); hanya interval yang berubah (rank #1: A $11.5M–$809.7M / 1.85 dex; B $9.9M–$940.6M / 1.98 dex), dan ukuran posisi ikut bergeser kecil lewat faktor conviction (A $24,460 vs B $23,340 untuk rank #1).
2. **Disclosure small-family.** Model kedua versi sama-sama tidak memberi family shift untuk family berkomponen traded < 4, tetapi hanya B yang menyatakannya: baris board B bertanda `*` pada family kecil, catatan board B menjelaskan "* rows are priced on the global curve alone", dan dekomposisi detail B menulis "family shift (none (1 traded comp, under the 4-comp floor)): 1x". Di A, protokol yang sama (family 1 traded comp) ditampilkan sebagai "family shift (fitted, shrunk): 1x" — label yang menyiratkan ada fit yang sebenarnya tidak ada.
3. **Posisi scatter.** Di app.js, A memanggil `scatter(r)` SETELAH section "The plan, as shipped on the board"; B memanggilnya tepat setelah blok band/risk, sebelum farm plan. Konsekuensi terverifikasi di screenshot detail: scatter plot 125 traded comps vs kurva fit TERLIHAT di screenshot detail B, dan TIDAK terlihat di screenshot detail A (berada di bawah bagian yang tertangkap screenshot). Tinggi scatter juga berubah (A H=188; B H=165).
4. **Kosmetik.** app.css: `.dstat b` font-size A 21px vs B 18px. Selebihnya diff berupa pemadatan komentar/teks penjelasan di B; mesin model (OLS fitComps, selectConfig damping, screenReason, riskScore, farmPlan) identik.

---

## CALL 1 — urutan presentasi: A dulu, lalu B

- Urutan: Entry A disajikan pertama, Entry B kedua.
- Materi call ini: seluruh materi di atas (source dashboard kedua versi + 3 screenshot per versi dibaca sebagai gambar + diff source).
- Penilaian per kriteria:
  1. Working radar: seimbang — keduanya watchlist 40/40, 204 priced, 138 screened-out beralasan, nilai titik dan ranking sama, screenshot sepakat dengan kode. Satu selisih kecil untuk B: angka proof yang dicetak B konsisten internal (cakupan 81% ≥ klaim 80%), sedangkan A mencetak 78% melawan label targetnya sendiri.
  2. Value model: **di sini mereka berpisah.** Mesin fit identik, tetapi interval A terbukti kurang-cakup dari klaimnya sendiri dan label family shift A menyesatkan untuk family 1 comp; B mengkalibrasi band (BAND_CAL) sampai cakupan terukur memenuhi klaim dan membuka aturan no-shift family kecil secara eksplisit.
  3. Farm plans: seri — struktur day-by-day 42 hari, gas per chain, posisi ter-collar, identik; hanya angka posisi bergeser kecil sebagai turunan lebar band.
  4. Page: B unggul tipis — scatter bukti kurva terlihat di fold detail B; di A scatter terkubur sesudah plan dan absen dari screenshot detail.
  5. Looks made: seri — palet/spacing/tipografi sama; selisih font .dstat 21 vs 18px tidak material.

- Reason (gaya judge, ±600 karakter):
"Criterion 1 is near-even: both cover the watchlist 40/40, price 204, screen 138 with reasons, and screenshots match code. They split on the value model's honesty. A prints 78% blind coverage against its own stated 80% band and calls a one-comp family's shift 'fitted, shrunk' at 1x. B scales its band x1.07 in band() (BAND_CAL) so measured coverage is 81%, marks small families * as priced on the global curve alone, and shows the traded-comps scatter in its detail fold; A's scatter sits below the shipped plan, outside its screenshot. Farm plans tie: day-by-day, gas-costed in both."
- **Verdict Call 1: B**
- **Margin Call 1: 3** (B = 0.5 + 0.3 = 0.80; A = 0.20)
- Call 1 ditulis dan dikunci pada 2026-11-29 21:02 WIB sebelum Call 2 dinilai; Call 2 tidak mengubah Call 1.

---

## CALL 2 — urutan presentasi: B dulu, lalu A

- Urutan: Entry B disajikan pertama, Entry A kedua. Call ini dinilai ulang dari materi yang sama, dari kriteria pertama, setelah Call 1 terkunci.
- Materi call ini: sama dengan Call 1 (source dashboard kedua versi + 3 screenshot per versi + diff source).
- Penilaian per kriteria (dari awal, urutan presentasi dibalik):
  1. Working radar: seri pada substansi — mesin, cakupan 40/40, 204 priced, 138 screened-out beralasan, dan ranking identik di kedua versi; screenshot keduanya sepakat dengan kodenya masing-masing.
  2. Value model: **perbedaan pertama yang nyata tetap di sini, dan tidak bergantung urutan.** Band B dikalibrasi (BAND_CAL x1.07 di `band()`) sehingga cakupan buta terukur 81% memenuhi klaim 80% yang dicetaknya; band A tanpa skala terukur 78% melawan klaim 80% yang sama. Aturan family <4 comp tanpa shift dibuka B (tanda * di board, "none (… under the 4-comp floor)" di detail), sedangkan A mencetak "fitted, shrunk: 1x" untuk family 1 comp — pembaca A diberi kesan ada fit yang tidak pernah ada.
  3. Farm plans: seri — rencana day-by-day 42 hari dengan gas terbiayai dan posisi ter-collar di keduanya; selisih angka posisi hanya turunan lebar band.
  4. Page: B unggul tipis — scatter 125 traded comps terlihat di screenshot detail B sebagai bukti kurva; di A scatter berada sesudah section plan dan tidak muncul di screenshot detail.
  5. Looks made: seri — presentasi visual nyaris identik.

- Reason (gaya judge, ±600 karakter):
"Both radars are one fitted machine: watchlist 40/40, 204 priced, identical point values, day-by-day gas-costed farm plans. The first real difference is the printed interval. B calibrates its band in band() (BAND_CAL x1.07) and its board's measured blind coverage, 81%, meets its stated 80%; A's unscaled band measures 78% against the same stated 80%. B also discloses what A hides: families under 4 traded comps get no shift — marked * on the board, 'none' in the detail — where A prints 'fitted, shrunk' 1x. B's detail screenshot shows the comps scatter; A's does not."
- **Verdict Call 2: B**
- **Margin Call 2: 3** (B = 0.5 + 0.3 = 0.80; A = 0.20)

---

## Skor agregat (rerata dua call, aturan make.fun)

| Label | Call 1 | Call 2 | Skor game (rerata) |
|---|---|---|---|
| A | 0.20 | 0.20 | **0.20** |
| B | 0.80 | 0.80 | **0.80** |

- Pemenang game blind test lokal ini: **B** (0.80 vs 0.20; kedua call sepakat, margin 3 dan 3).
- Catatan kalibrasi margin: margin bukan 4–5 karena nilai titik, ranking, screening, farm plan, dan halaman kedua versi pada dasarnya radar yang sama; selisihnya terkonsentrasi pada kejujuran kalibrasi interval, disclosure aturan family kecil, dan keterlihatan scatter di screenshot detail. Margin bukan 1–2 karena selisih itu menyentuh kriteria 2 (value model) secara langsung dan terbukti dari angka yang dicetak masing-masing versi sendiri.

## Batasan & disclaimer wajib

- Blind test ini hanya menilai dossier-ekivalen lokal (source dashboard + screenshot) dari dua versi, oleh satu reviewer, dalam dua urutan presentasi.
- **Hasil blind test tambahan lokal ini tidak memprediksi hasil server make.fun** — penilaian server memakai judge, lawan, dan prosesnya sendiri di luar materi dan kendali reviewer ini.
- Tidak ada tindakan eksternal apa pun yang dilakukan dalam audit ini: tanpa submission, tanpa kuota, tanpa wallet, tanpa transaksi; satu-satunya file yang ditulis adalah laporan ini.

---

## UNBLIND — hanya untuk Kimo

- Lemparan acak: `shuf -e heads tails -n 1` → heads → aturan yang dinyatakan sebelum lemparan: heads = P menjadi A.
- **A = Versi P = `~/workspace/makefun/token-radar-v2/`**
- **B = Versi Q = `~/workspace/makefun/token-radar-v22-scratch/`**
- Skor dalam label: A 0.20 — B 0.80 (Call 1 margin 3 untuk B; Call 2 margin 3 untuk B).
