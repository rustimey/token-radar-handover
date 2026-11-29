# FORCE_LAST & DAFTAR RISIKO — Token Radar (token-radar-01)

Disusun 29 Nov 2026 dari competition.yaml + RULES.txt (folder ini), RAW-DATA.json, AUDIT-A-C-V21.md, AUDIT-B-V22.md. Kutipan aturan adalah teks asli file di folder ini; penilaian risiko diberi label.

## 1. Force_Last — aturan dan konsekuensi

Teks resmi (competition.yaml, `submission_rule`, baris 431–436 salinan folder ini):

```yaml
submission_rule:
  rule: Force_Last
  max_per_day: 5
  max_total: 10
  transcripts_required: true
  strategy_note_required: false
```

Dan RULES.txt, bagian Submitting: "Your final entry is your most recent submission with a receipt before the deadline." Batas pengiriman: paling banyak 5 submission per hari UTC dan 10 total per entrant (RULES.txt, Submitting).

Konsekuensi mekanis (fakta aturan, bukan interpretasi):
1. **Entry terakhir yang menghitung.** Begitu v2.2 disubmit dan diterima receipt-nya sebelum deadline (14 Des 2026 10:00 UTC = 17:00 WIB), v2.2 menjadi satu-satunya entry final akun ini; v2.1 berhenti menjadi entry final pada detik yang sama — tidak ada mekanisme "kembali ke v2.1".
2. **Penolakan di hilir tetap menggantikan.** Transcript gate berjalan SEBELUM grading: entry yang gagal satu check saja "is rejected: it is not graded and takes no reward" (RULES.txt, Transcript gate). Bila v2.2 ditolak transcript gate di server, akun ini tidak punya entry final yang ter-grade sama sekali — posisi v2.1 (rate 94,8037%, 20-0-0, valid=1) hangus bersamanya.
3. **Snapshot yang sama tidak bisa di-submit ulang oleh akun lain, tetapi akun yang sama boleh** ("You may submit your own snapshot again") — jalan pemulihan teoretis bila v2.2 gagal adalah me-submit ulang snapshot v2.1 sebagai submission baru, dengan syarat: kuota masih ada, can_submit true, bundle v2.1 masih dapat diproduksi, dan receipt-nya masuk sebelum deadline. Jalan ini BELUM pernah diuji dan bergantung pada syarat-syarat di risiko §2.6.
4. **Kuota terpakai permanen.** Submission yang gagal tetap mengonsumsi hitungan (status akun 18 Nov: entries made 3, hard limit tersisa 17/20 pada pembacaan CLI saat itu; max_total kompetisi 10). Setiap percobaan mengurangi ruang pemulihan.

## 2. Daftar risiko lengkap

### 2.1 Risiko gagal screening (v2.1, entry aktif)
- Garis screening final = interval-low terbaik ke-40; entry lolos bila interval HIGH-nya mencapai garis itu (RULES.txt, Heats). Garis **dipatok ulang saat deadline** dari field final.
- Fakta terukur (AUDIT-A-C): garis 94,5810% pada 29 Nov 19:13 WIB dan identik pada pull 21:03 WIB; garis naik dari 94,00% (18 Nov) ke 94,5810% (29 Nov) dalam 11 hari. High v2.1 = 96,2967 → margin **+1,7157 pt** pada snapshot ini.
- Risiko: bila garis naik melewati 96,2967 sebelum/pada deadline, v2.1 terscreen-out — "it plays no final game and is never paid". Laju kenaikan ke depan: **UNKNOWN** (tren adalah data, proyeksi bukan). Field bertumbuh ±550 submission/hari (39.403 submission, 22.537 ranked pada 29 Nov) dan dev rate entry baru terus masuk.

### 2.2 Risiko transcript gate v2.2 di server
- Belum pernah diuji di server (register folder ini, bagian D). Bukti lokal: 7 check bernama PASS dari log, thinking_committed UNVERIFIED by design, thinking_priced bergantung pada lampiran usage yang belum diproduksi, thinking_fresh berupa catatan.
- Perbedaan teks aturan (checksums.md): salinan RULES di kit terbaru memuat syarat yang tidak ada di salinan paket — lima field deklarasi bundle (sejak entry diterima 17 Nov 00:00 UTC) dan penolakan entry tanpa system prompt (sejak 18 Nov 12:00 UTC), plus kepala file yang menyatakan checks yang berlaku adalah checks saat entry diperiksa. Entry v2.2 yang disubmit sekarang akan dinilai dengan checks yang berlaku saat itu, bukan checks 17 Nov.

### 2.3 Risiko bundle v2.2 tidak dapat diproduksi secara sah
- Terverifikasi ulang 29 Nov (folder 07 §2, §6): (a) tidak ada file sesi yang membawa system prompt harness; (b) rantai induk tidak utuh (sesi v2.2 irisan dari seq 5235; sesi v2.1-B irisan pasca-kompaksi; sessions.json tanpa tautan parent).
- Bundle yang sah menuntut rantai sesi induk penuh + file instruksi induk ikut terunggah. Membuat/merekonstruksi sesi untuk menutup celah ini dilarang (transcript fabrikasi/edit = diskualifikasi, §2.5) dan dilarang oleh arahan Tommy.

### 2.4 Risiko handed_over_places none
- Aturan (competition.yaml baris 317, teks judge/transcript): entry dengan sesi handed-over "is ranked where it scores but takes no paid place".
- Fakta: set sesi saat ini bersih — field `"handed_over"` 0 kemunculan di 3 file sesi (folder 07). Risiko muncul hanya bila saat produksi bundle nanti ada sesi yang terpaksa diserahkan sebagai handed-over (mis. sesi induk yang tidak punya log harness) — persis titik lemah §2.3: jalan pintas menutup blocker bundle lewat handed-over akan menyelamatkan grading tetapi **menghapus kelayakan hadiah**.

### 2.5 Risiko diskualifikasi (daftar RULES.txt, Disqualification — yang relevan)
- Transcript fabrikasi, diedit, ditahan, atau dipinjam.
- Menyerahkan karya orang lain sebagai milik sendiri, atau berbagi entry antar-entrant.
- Lebih dari satu akun per orang.
- Membuat repo privat, menghapus lisensi, atau menulis ulang history sampai commit yang disubmit hilang sebelum verifikasi selesai.
- Menjangkau network, mem-probe/meloloskan diri dari sandbox, atau menyerang grader/scorer.
- Mengeksploitasi bug gate scorer/grader untuk menempati posisi yang tidak didukung verdict judge.
- Informasi palsu pada detail payout klaim (nama legal, negara, formulir pajak).
- Risiko turunan redaksi: RULES memperingatkan meredaksi apa pun yang memengaruhi hasil entry (kode, file yang dikirim, perintah, tool output, reasoning) dapat berujung diskualifikasi — daftar redaksi pribadi di folder 07 §5 harus dibatasi ketat pada detail pribadi.

### 2.6 Risiko can_submit / kuota berubah
- Fakta: can_submit **false** pada 18 Nov (kuota reputasi; server menyatakan batasnya tidak tetap dan tidak ada tindakan akun yang menaikkannya), lalu **true** lagi pada bacaan status 29 Nov 16:01 WIB. Tidak ada jaminan status itu bertahan sampai jendela keputusan.
- Bila can_submit false pada saat keputusan submit diambil, tidak ada submission apa pun yang bisa masuk — v2.1 bertahan secara default, dan opsi v2.2 tertutup tanpa risiko Force_Last terpicu.

### 2.7 Risiko privacy / G2 pada produksi bundle
- Bundle penuh membawa transkrip chat induk + file instruksi yang memuat residu privat jauh lebih luas daripada 3 sesi builder (folder 07 §5). Redaksi manual yang kurang → data pribadi terunggah ke server make.fun; redaksi yang berlebih pada materi yang dinilai → risiko §2.5.

### 2.8 Risiko finalist review (top-5)
- Entry peringkat 1–5 final ditahan sampai 60 menit untuk review tim make.fun; tim dapat mendiskualifikasi dengan alasan, dan entry berikutnya naik (RULES.txt, After the deadline). Berlaku untuk v2.1 maupun v2.2 bila mencapai 5 besar.

### 2.9 Risiko interpretasi data (untuk penilai)
- 39/40 reason judge terpotong tepat 600 karakter — ekornya tidak ada di data mana pun yang dipegang; merekonstruksinya dilarang. Kesimpulan apa pun dari reason harus memperlakukan 39 teks itu sebagai bukti parsial.
- Angka "93,7520%" tidak berdasar dokumen (UNKNOWN, folder 10). Interval 95% di dokumen paket tidak terturunkan dari SE tercatat (REPORTED, folder 10).

## 3. Ringkasan satu kalimat
Risiko v2.1 terkonsentrasi di luar kendali (garis screening bergerak); risiko v2.2 terkonsentrasi di dalam proses (bundle + transcript gate yang belum pernah teruji di server), dan Force_Last membuat kedua risiko itu tidak dapat dipegang bersamaan — memilih satu berarti melepaskan yang lain.
