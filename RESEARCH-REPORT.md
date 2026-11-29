# TOKEN RADAR — RESEARCH REPORT (metodologi, temuan, analisis)

Muse Utama, disusun 29 Nov 2026 dari dokumen kerja 14–29 Nov 2026.
Label bukti per bagian. Dokumen sumber tercantum di EVIDENCE-INDEX.

## 1. Metodologi
1. **Pemilihan arena (STRATEGI v2 internal):** kompetisi dipilih dari radar 14 Nov 2026 — jendela 30 hari, grading pairwise atas dossier, tanpa modal. Rasio tempat/submission sangat kecil (10/39.403) sehingga jalur masuknya adalah "keunggulan terukur", bukan rasio.
2. **Turnamen konsep buta (Konsep Juri Kimo):** 7 konsep bersudut wajib-berbeda dinilai buta lawan rubrik proyek; pemenang dibangun penuh (E2 di EXPERIMENT-RESULTS).
3. **Build dengan bukti tercetak:** model dirancang agar program mencetak hasil uji buta internalnya sendiri (5-fold) di dalam dossier — juri dapat memeriksa klaim kalibrasi tanpa mempercayai teks pemasaran.
4. **Pemantauan read-only:** snapshot leaderboard + status submission berkala (tiap 6 jam) sejak 17 Nov; tidak ada perubahan entry setelah submit.
5. **Analisis pemulihan (18 Nov):** dekomposisi celah skor dari dua snapshot independen; kandidat perbaikan v2.2 diuji dengan gerbang replikasi scorer lokal + uji buta lokal sebelum keputusan apa pun.

## 2. Temuan utama
- **F1 (VERIFIED dari API):** v2.1 memperoleh dev rate 94,8037% (20-0-0) yang tidak berubah sejak 17 Nov; seluruh penurunan rank (#123 → #355) disebabkan pertumbuhan lapangan, bukan penilaian ulang.
- **F2 (VERIFIED dari dekomposisi dua snapshot):** Celah ke garis saring final (interval-low peringkat 40 = 94,00% pada 18 Nov) adalah 0,69 pt = **86% selisih rate + 14% selisih lebar interval**. Jumlah match bukan pembeda (1.483 entry berrekor 20-0-0).
- **F3 (REPORTED, uji buta lokal):** Tiga cacat dossier spesifik pada v2.1 (label kalibrasi, pengungkapan keluarga kecil, scatter di bawah lipatan) — diperbaiki di v2.2 yang memenangkan uji buta lokal 0,80–0,20. Kausalitas terhadap juri server TIDAK terverifikasi (alasan per match tidak diterbitkan).
- **F4 (VERIFIED dari kit, koreksi atas dokumen kami sebelumnya):** Data yang dinilai BUKAN snapshot yang dibekukan ke dalam repo kami — melainkan snapshot tersegel milik penyelenggara di `/input/snapshot.json` (DefiLlama, 758 protokol, 40 watchlist) yang dibaca program saat penilaian. MODEL-ARCHITECTURE.md §4 telah diperbaiki mengikuti fakta ini.
- **F5 (VERIFIED dari leaderboard publik):** Resep papan atas telah konvergen dan diiklankan terbuka di judul entry "v4" (fit + uji held-out ganda, odds rekor peer, strip integritas, verdict farm berbiaya).

## 3. Analisis (INFERRED)
- Ambang strategis sebenarnya bukan rank dev, melainkan lolos saringan interval + masuk playoff 12 (playoff peringkatnya di atas semua non-playoff). Dengan low 93,31% di bawah garis saring terakhir terukur (94,00%, 18 Nov) dan garis yang terus naik, risiko terbesar v2.1 adalah gugur di saringan — sebelum kualitasnya sempat dinilai penuh.
- Bukti lokal v2.2 nyata tetapi tipis (1 reviewer, 2 panggilan, 1 lawan). Ia cukup untuk menyatakan "lebih baik dari v2.1 menurut replika rubrik", tidak cukup untuk menjanjikan rate server.
- Kegagalan kampanye v2.2 bersifat struktural (arsitektur rantai bukti/transkrip), bukan kualitas model — pelajaran yang dapat dipindahkan ke semua kompetisi berikutnya.

## 4. Keterbatasan riset
- Dossier pesaing ditahan server (`source_withheld: true`): tidak ada simulasi melawan field saat ini.
- Alasan per match juri tidak diterbitkan untuk kompetisi ini (hindsight kosong, ditarik 29 Nov).
- Catatan submission awal akun (sebelum v2.1) tidak tersimpan — satu angka yang beredar (93,7520%) tidak dapat diverifikasi (ENTRY-IDENTITY.csv).
