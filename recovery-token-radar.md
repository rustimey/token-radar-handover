# RECOVERY ANALYSIS — token-radar-01

**Tanggal:** Rabu, 18 November 2026, ±21:50 WIB · **Sifat:** ANALISIS & RENCANA, READ-ONLY.
Tidak ada submit/resubmit, tidak ada kuota dipakai, repo `token-radar-v2/` (beku @1a6e00b) hanya dibaca.
**Sumber:** MASTER-AUDIT-2026-11-18.md (live 21:16–21:40 WIB); leaderboard API resmi ditarik ulang malam ini (±21:47 WIB); CLI `status --competition` (read-only, ±21:52 WIB); catatan lokal hidden_files (eval-v22, build-scratch-v22, review-buta-radar-v22, build-radar-v21 — semua 17 Nov 2026).
**Konvensi:** FAKTA = terverifikasi dari sumber di atas. OBSERVASI = pola terukur. HIPOTESIS = dugaan berlabel, bukan kesimpulan.

**Keadaan kompetisi:** deadline **14 Des 2026 17:00 WIB**; final 14 Des 17:10 – 15 Des 05:10; result_due 29 Des 05:10 WIB. Pot **$1.325, hanya 10 posisi berbayar** (#1 $1.000; #2–5 $50; #6–10 $25). Aturan submission: **Force_Last** (hanya entri terakhir yang dihitung).

---

## 1. PENYEBAB — mengapa v2.1 di bawah garis saring padahal rekor dev 20-0-0?

### FAKTA (leaderboard live, 18 Nov ±21:47 WIB)
- v2.1 (submission `01a1e8b6-4451-7366-9960-89a636c023ab`): **#123 dari 12.020 entri** (11.842 berperingkat), win rate **94,80%**, interval 90% **93,31–96,30** (lebar **2,99 poin**), prize_eligible=true.
- **Garis saring final** (interval-low peringkat 40): low #40 = **94,00%** → low kita **0,69 poin di bawah garis**.
- **Cutoff TOP 10 (rate): 95,97%** → gap rate kita **−1,17 poin**. Ada **110 entri** dengan rate di atas kita, dan 110 entri dengan low di atas low kita.
- Dekomposisi celah low ke #40 (konsisten dua snapshot independen, 17 & 18 Nov): **0,69 = 0,59 dari selisih rate (≈86%) + 0,10 dari selisih half-width bawah (≈14%)**.
- Lebar interval kita **2,99 adalah yang terlebar di papan atas**: top-100 median 2,81, maksimum 2,93. Half-width bawah kita 1,49 vs median top-100 1,41 (min 1,18).
- **Jumlah match BUKAN pembeda** (evaluasi 17 Nov atas snapshot 9.238 entri): seluruh 15 teratas bermain 20 match berrekor 20-0-0 — identik dengan kita; 1.483 entri di papan berrekor 20-0-0. Rekor sempurna adalah hal umum; yang membedakan adalah rating Bradley–Terry (margin kemenangan + kekuatan lawan yang dikalahkan), bukan rekor mentah.
- **Field menguat SETELAH v2.1 disubmit dan setelah evaluasi lokal:** 20 dari 50 entri teratas malam ini diterima server *sesudah* snapshot evaluasi 17 Nov 17:21 WIB — termasuk #1 baru (nyx77, rate 96,52%, lebar interval hanya 2,36). Garis saring naik dari 93,90 (17 Nov) ke 94,00 (18 Nov).

### Vonis penyebab (berbasis dekomposisi di atas)
1. **Faktor utama (≈86%): kekuatan entry sebagaimana dinilai juri — win rate-nya.** Satu-satunya jalan menaikkan low adalah menaikkan rate; interval mengikuti. Pada half-width saat ini (1,49), low ≥ 94,00 menuntut rate ≥ **±95,49** (+0,69 dari 94,80). TOP 10 menuntut rate ≥ 95,97 (+1,17).
2. **Faktor minor (≈14%): lebar interval.** Lebar adalah *keluaran* kepastian Bradley–Terry (margin + kekuatan lawan), bukan tuas yang bisa diatur langsung — tidak ada cara mekanis mempersempitnya dari sisi kita selain menang lebih meyakinkan melawan lawan lebih kuat, yang di luar kendali entri.
3. **DITOLAK sebagai penyebab: jumlah game dev.** Semua pesaing relevan memainkan jumlah match yang sama (20) dengan rekor sempurna yang sama.

### HIPOTESIS (berlabel — belum terbukti di server)
- HIPOTESIS: rate v2.1 tertahan oleh tiga cacat spesifik yang terlihat juri di dossier — (i) label "target 80%" padahal cakupan pita terukur hanya 78,4%; (ii) aturan keluarga comps kecil tidak diungkap (115/204 baris, termasuk #1, dihargai kurva global tanpa penjelasan); (iii) scatter plot bukti model jatuh 100% di bawah lipatan screenshot detail. Dasar: Reviewer Buta lokal ronde 2 menamai ketiganya secara eksplisit dengan rubrik resmi. Ini rantai kausal yang *masuk akal*, bukan yang terverifikasi — server tidak pernah memberi alasan per entri.

---

## 2. V2.2 — apa yang berubah, bukti yang ada, bukti yang belum ada

Kandidat v2.2 = commit `16bf39e` di repo scratch `token-radar-v22-scratch/` (di atas `1a6e00b` = v2.1; 6 file berubah). Repo utama tidak disentuh (terverifikasi HEAD tetap `1a6e00b`, status bersih).

### Tiga perubahan persis (FAKTA, dari build-scratch-v22-2026-11-17.md)
1. **Kalibrasi pita `BAND_CAL = 1,07`** di `band()` (skala offset log): cakupan uji buta 5-fold **78,4% → 80,8%** (memenuhi target 80% yang dinyatakan), lebar median pita 1,910 → 2,0435 dex, median error **tidak berubah ×3,6548**. Harga titik **byte-identik** di 204/204 baris (nilai & urutan peringkat tidak bergeser satu pun); yang ikut berubah hanya ukuran posisi farm (faktor conviction memakai lebar pita baru).
2. **Scatter dipindah ke dalam lipatan screenshot detail:** dari Y 1107–1295 (**0% terlihat**) menjadi Y 584–749 (**100% terlihat**); plot diperkecil 205→165px, dgrid dipadatkan (217→177px); tabel farm tetap 100% terlihat (880–1060). Pengorbanan: daftar langkah farm (duplikat verbatim tabel) sebagian jatuh di bawah lipatan.
3. **Pengungkapan keluarga kecil (teks saja, nol perubahan angka):** aturan lantai-4 dinyatakan di papan, header model, dan dekomposisi detail; penanda `*` pada tepat **115 baris** ber-family_n < 4 (terverifikasi di render).

Total sumber dashboard 51.981 byte ≤ gerbang 52.000 (v2.1: 51.949). Dua run program byte-identik.

### Bukti yang SUDAH ada
- **Gerbang lokal replikasi scorer: 7/7 LULUS** (dashboard_files, board_file 204 baris, sorted_by_value, coverage 40/40, farm_steps, screenshots ≤512 KiB, dossier_matches ≤1,5 MiB).
- **Blind test 0,80–0,20** — konteks persisnya (review-buta-radar-v22-2026-11-17.md): **satu** reviewer buta (Kimo Asisten Reviewer Buta ronde 3), metode meniru penilaian dev server (dossier dibaca utuh, 5 kriteria rubrik resmi berurutan, perbedaan pertama menentukan), **2 panggilan** (kedua urutan penyajian A/B), margin 3 pada kedua panggilan → skor 0,80 per panggilan, agregat **v2.2 0,80 — v2.1 0,20**. Kriteria penentu: kriteria 2 (kalibrasi cakupan kini konsisten 81% vs target 80% + pengungkapan keluarga kecil), diperkuat kriteria 4 (scatter terlihat). Kriteria 3 (farm) justru dimenangkan tipis oleh v2.1.
- **Angka proof dicetak program sendiri** dan tereplikasi sempurna oleh harness evaluasi independen (baseline v2.1 tereplikasi persis sebelum varian diuji).

### Bukti yang BELUM ada (semuanya syarat sebelum layak submit)
1. **Kit check resmi pada repo scratch v2.2** — belum pernah dijalankan (yang ada: kit check untuk v2.1 = 5 pass, 1 fail `transcripts_present`, 14 skip, 3 at-submission). Dan bundle WAJIB memakai kit TERBARU: CLI malam ini memperingatkan salinan kit lokal **level 9 vs server level 20** (pelajaran permanen: selalu kit terbaru).
2. **Cek transkrip bundle** — `in_window` + `thinking_reproduces ≥ 30%` untuk sesi builder v2.2: belum pernah dibundel/diaudit. Aturan keras: JANGAN submit sebelum SELURUH suite lokal lolos, transkrip termasuk.
3. **Uji lawan field SAAT INI** — blind test yang ada hanya v2.2 vs v2.1, dilakukan 17 Nov. Sejak itu 20/50 entri teratas berganti (termasuk #1 baru). Simulasi penuh melawan dossier pesaing **tidak mungkin dilakukan**: sumber pesaing ditahan server (`source_withheld=true`) — yang publik hanya judul, screenshot tidak tersedia, dan angka leaderboard. Yang masih bisa: ronde blind kedua oleh reviewer segar (lihat §5).
4. **Ronde blind kedua / reviewer independen kedua untuk v2.2** — bukti sekarang bertumpu pada satu reviewer, n=2 panggilan, pasangan lawan tunggal. v2 dan v2.1 masing-masing melewati ronde blind mereka sendiri; v2.2 baru satu ronde.
5. **Bukti server apa pun** — blind test lokal mengukur replika rubrik kita, bukan juri server; tidak ada angka yang menjanjikan rate server tertentu (dinyatakan eksplisit di kedua dokumen sumber).

---

## 3. RISIKO ENTRI-TERBARU (Force_Last) — kuantifikasi skenario

FAKTA: `submission_rule: Force_Last` terkonfirmasi dari API malam ini. Mengirim v2.2 **menggantikan v2.1 secara permanen** dan me-reset round penilaian; tidak ada jalan kembali ke v2.1.

| Skenario | Mekanisme | Hasil terukur terhadap garis |
|---|---|---|
| **Terbaik** | Juri server menghargai tiga perbaikan seperti reviewer lokal (kriteria 2 & 4 adalah perbedaan pertama yang menentukan) | Rate naik ≥ +0,69 (≥95,49 pada lebar sekarang) → low melewati garis saring 94,00 → dinilai penuh di final. Naik +1,17 (≥95,97) → zona TOP 10 / berbayar. Nilai: #6–10 $25, #2–5 $50, #1 $1.000 |
| **Tengah** | Rate naik sebagian (+0,2 s.d. +0,6) | Tetap di bawah garis saring — posisi akhir mirip v2.1 (tak berbayar), hanya lebih dekat. Kerugian praktis ≈ nol selain round reset |
| **Terburuk** | Juri server menimbang berbeda dari reviewer lokal — mis. menghukum pita yang lebih lebar (2,04 dex) lebih berat daripada menghargai kejujuran kalibrasi, atau menilai halaman detail yang lebih padat lebih buruk | Rate v2.2 < 94,80 → posisi v2.1 saat ini (**#123, low 93,31, prize_eligible, high interval 96,30**) hilang permanen, diganti posisi lebih rendah |

**Pembatas kerugian yang jujur:** yang dipertaruhkan bukan posisi kuat. v2.1 sendiri berada 0,69 poin di bawah garis saring — estimasi audit: peluang reward v2.1 apa adanya hanya **±5–10%** (dan itu pun bergantung garis final yang dihitung dari field final, bukan field dev malam ini). Jadi skenario terburuk menghilangkan tiket bernilai kecil itu, bukan zona hadiah yang sudah di tangan. Sebaliknya skenario terbaik adalah satu-satunya jalur portofolio menuju hadiah bernilai besar (#1 = $1.000 dari pot $1.325).

**Yang TIDAK bisa dikuantifikasi (dinyatakan, bukan ditebak):** probabilitas masing-masing skenario. Satu-satunya bukti arah adalah blind test lokal n=2 panggilan / 1 reviewer — cukup untuk menyatakan "v2.2 lebih baik dari v2.1 menurut replika rubrik kita", tidak cukup untuk memberi angka peluang server.

---

## 4. KUOTA REPUTASI — status, pemantauan, implikasi jadwal

### FAKTA (CLI `status`, read-only, 18 Nov ±21:52 WIB — verifikasi ulang malam ini)
- `can submit now: **no**` — alasan resmi: **kuota reputasi akun** ("No entries are left for this account in token-radar-01 (account reputation)").
- Bukan batas lain: hard limit tersisa **17 dari 20**; kuota harian 3/3 tersisa; entries made 3 (kept 2).
- Server menyatakan eksplisit: batas ini **bukan tetap** — penimbangan ulang akun terjadi sewaktu-waktu **tanpa pemberitahuan**, dan **tidak ada langkah apa pun dari sisi akun yang bisa menaikkannya** ("No step the account can take raises it").

### Cara memantau (read-only, nol biaya kuota)
- Perintah `status --competition token-radar-01` via CLI kit — membaca status saja, tidak mengonsumsi apa pun. Cukup dijalankan berkala (mis. menyatu dengan watch leaderboard harian Token Radar yang sudah berjalan pukul 09:11 WIB — penambahan cek `can_submit` ke watch itu adalah *usulan* untuk Tommy, belum diubah).
- Yang dicatat tiap cek: `can submit now` ya/tidak + tanggal/waktu WIB. Perubahan false→true adalah satu-satunya sinyal yang penting.

### Implikasi jadwal terhadap deadline 14 Des
- Jendela tersisa: **±26 hari** (18 Nov → 14 Des). Pemulihan bisa terjadi kapan saja atau tidak sama sekali — tidak ada pola yang bisa diprediksi dari data yang tersedia (BELUM TERVERIFIKASI: riwayat perubahan status ini sebelumnya; yang tercatat hanya false pada 18 Nov).
- Konsekuensi praktis: **seluruh persiapan harus selesai SEBELUM pemulihan**, karena bila `can_submit` pulih mendekati deadline, tidak ada waktu mengerjakan cek transkrip/kit dari nol.
- REKOMENDASI batas internal (untuk diratifikasi Tommy): perlakukan **12 Des 17:00 WIB** sebagai batas keputusan terakhir — memberi buffer 48 jam sebelum deadline untuk bundle + submit + verifikasi status server, dan menghindari submit di jam-jam terakhir (pelajaran: status pasca-submit wajib dicek ulang beberapa jam kemudian).

---

## 5. RENCANA — persiapan read-only sekarang, urutan keputusan, kriteria objektif

### A. Langkah persiapan yang bisa dilakukan SEKARANG (tanpa kuota, tanpa menyentuh repo beku)
| # | Langkah | Isi | Estimasi |
|---|---|---|---|
| 1 | Kit check resmi untuk v2.2 | Unduh kit TERBARU (level server) ke folder scratch terpisah; jalankan `check` terhadap repo scratch v2.2. Read-only terhadap repo; menutup celah bukti §2.1 | ±30 mnt |
| 2 | Audit transkrip sesi builder v2.2 | Verifikasi timestamp sesi builder scratch (in_window: sesi mulai setelah kompetisi dibuka 14 Nov) + estimasi thinking_reproduces dari catatan sesi — read-only, tanpa bundel sungguhan. Menutup celah §2.2 | ±30 mnt |
| 3 | Ronde blind kedua v2.2 vs v2.1 | Reviewer segar yang belum membaca ronde 3, kedua urutan penyajian, rubrik sama, kunci A/B baru. Menutup celah §2.4 (reviewer independen kedua) | ±1–2 jam |
| 4 | Snapshot cutoff berkala | Lanjutkan watch leaderboard harian yang ada; catat garis saring (low #40) & cutoff TOP 10 tiap snapshot agar keputusan memakai garis terbaru, bukan garis 18 Nov | berjalan (cron ada) |
| 5 | Pantau `can_submit` | Cek status read-only berkala (§4); laporkan HANYA bila berubah false→true | ±2 mnt/cek |
| 6 | Paket keputusan satu halaman | Ringkasan angka terbaru (garis saring, gap, hasil langkah 1–3, status kuota) disiapkan agar keputusan Tommy bisa diambil dalam satu bacaan saat kuota pulih | ±20 mnt |

Total persiapan inti (1–3, 6): **±2–3 jam kerja**, semuanya read-only, nol kuota, nol perubahan pada repo beku maupun scratch (langkah 1–2 hanya membaca; langkah 3 hanya membaca dossier yang sudah ada).

### B. Urutan keputusan untuk Tommy
1. **Sekarang:** ratifikasi kriteria layak-submit/berhenti (bagian C) + setujui/tolak langkah persiapan 1–3 & 6.
2. **Setelah persiapan selesai:** laporan hasil (kit check, transkrip, blind ronde 2) — Tommy menilai apakah v2.2 *siap secara bukti*, terpisah dari soal kuota.
3. **Bila `can_submit` pulih:** keputusan submit eksplisit dari Tommy dengan angka garis saring terbaru di tangan. Tanpa keputusan ini, tidak ada submit — HOLD tetap berlaku.
4. **Bila 12 Des tercapai tanpa pemulihan:** v2.1 berdiri apa adanya; kampanye v2.2 ditutup dan dicatat.

### C. Kriteria objektif — ditetapkan di muka
**LAYAK SUBMIT hanya bila SEMUA terpenuhi:**
- [ ] `can_submit = true` terkonfirmasi, dan waktu submit ≥48 jam sebelum deadline 14 Des 17:00 WIB (batas internal 12 Des).
- [ ] Kit check kit-terbaru pada scratch: tidak ada fail selain item at-submission; gerbang replikasi tetap 7/7.
- [ ] Audit transkrip: sesi builder in_window PASS dan estimasi reproduces ≥30% (ambang aturan keras).
- [ ] Blind ronde kedua (reviewer segar, dua urutan): v2.2 menang atau agregat ≥0,60 untuk v2.2; angka proof v2.2 bertahan (cakupan ≥80%, median error ≤ ×3,65).
- [ ] Persetujuan eksplisit Tommy pada langkah B.3.

**BERHENTI (v2.1 berdiri, tidak ada submit) bila SALAH SATU terjadi:**
- [ ] `can_submit` masih false pada 12 Des 17:00 WIB.
- [ ] Kit check / audit transkrip gagal pada item yang tidak bisa diperbaiki tanpa mengubah substansi v2.2 (mengubah substansi = kandidat baru = siklus bukti dari nol).
- [ ] Blind ronde kedua berbalik memihak v2.1 (agregat <0,50 untuk v2.2).
- [ ] Tommy tidak memberi persetujuan submit — HOLD adalah default, bukan pengecualian.

---

## Ringkasan satu paragraf
v2.1 di bawah garis saring terutama karena **rate** (86% dari celah 0,69 poin), bukan jumlah match (identik dengan semua pesaing) dan bukan terutama lebar interval (14%, dan lebar adalah keluaran, bukan tuas). v2.2 memperbaiki persis tiga cacat yang dinamai reviewer rubrik lokal — kalibrasi pita kini jujur (80,8% vs klaim 80%), scatter terlihat juri, aturan keluarga kecil diungkap — dan memenangkan blind test lokal 0,80–0,20, tetapi buktinya masih tipis (1 reviewer, 2 panggilan, lawan tunggal v2.1, field sudah berganti sejak uji) dan dua gerbang wajib belum ada: kit check resmi + audit transkrip. Risiko Force_Last nyata tetapi terbatas: yang dipertaruhkan tiket ±5–10% milik v2.1, yang dikejar satu-satunya jalur hadiah besar di portofolio. Penentu jadwal bukan lagi kualitas — melainkan kuota reputasi yang malam ini masih `can_submit=false`, tak bisa dinaikkan dari sisi akun, dan bisa pulih tanpa pemberitahuan; karena itu persiapan read-only (±2–3 jam) harus tuntas lebih dulu, dengan batas keputusan internal 12 Des.
