# ARSIP PEMBELAJARAN — Token Radar v2.2 (KAMPANYE DITUTUP)

**Keputusan penutup:** Tommy, 18 November 2026 22:25 WIB (G2 Decision).
**Status akhir:** v2.1 dipertahankan sampai hasil final (due 29 Des 2026 05:10 WIB). v2.2 TIDAK dilanjutkan ke produksi atau submission.

## Keputusan G2 (persis)

- **A — DISETUJUI SECARA TERBATAS:** deklarasi prompt tunggal verbatim seq 4795 diakui sebagai pendekatan yang sah berdasarkan bukti asli. Hanya menyangkut pendekatan deklarasi — bukan izin membuat bundle atau submission.
- **B — DITOLAK:** pelampiran parent chat utama secara utuh tidak disetujui. Residu informasi pribadi, wallet, transaksi, finansial, dan konteks proyek lain terlalu luas. Dilarang mencari jalan pintas melalui pemotongan, rekonstruksi, atau penggantian bukti yang tidak diizinkan.
- **C — TIDAK DIIZINKAN UNTUK SAAT INI:** tidak ada bundle nyata dan tidak ada `makefun check` terhadap bundle produksi.
- **D — TIDAK DISETUJUI:** tidak ada submission v2.2, penggunaan kuota, atau penggantian kandidat.

## Dokumen kampanye (semua di ~/workspace/makefun/)

| Dokumen | Isi |
|---|---|
| recovery-token-radar.md | Analisis pemulihan: penyebab celah 0,69 poin (86% selisih rate), isi & bukti v2.2, risiko Force_Last, rencana persiapan |
| recovery-token-radar-DECISION.md | Hasil persiapan read-only: kit check PASS, audit transkrip (in_window PASS, reproduces 59,4%), blind ronde 2 = 0,80–0,20, vonis per syarat |
| bundle-production-checklist-v22.md | Investigasi kelengkapan bundle kit terbaru: klasifikasi bukti (a)–(e) per komponen, dry-run konfigurasi A/B/C/E, Skenario A/B, risiko R1–R10 |
| g2-decision-package-v22.md (+ PDF & gambar halaman di g2-pages/) | G2 Risk Review: privacy review parent chat, verifikasi Force_Last, kesiapan produksi, evaluasi manfaat, paket keputusan A–D |

## Bukti yang dicapai v2.2 (untuk arsip, BUKAN klaim TOP 5)

- Tiga perbaikan dossier terukur: kalibrasi cakupan 78,4% → 80,8% (papan terukur 81% vs klaim 80%), scatter terlihat 0% → 100%, pengungkapan aturan keluarga kecil.
- Dua blind test independen (reviewer berbeda, dua urutan presentasi sepakat): v2.2 menang 0,80–0,20 atas v2.1, penentu kriteria kalibrasi.
- Proyeksi maksimal berbasis bukti: lolos garis saring s.d. tepi TOP 10 — bukan TOP 5. Blind test adalah replika rubrik lokal, bukan bukti penilaian juri resmi.

## Mengapa kampanye berhenti (rantai keputusan)

1. Kandidat v2.2 secara teknis dapat dilengkapi (dry-run konfigurasi E: run record tanpa item missing) — kelayakan teknis bukan penghalang.
2. Penghalang 1: `can_submit` = no (kuota reputasi akun) — di luar kendali kami, tanpa jalur pemulihan yang bisa diambil.
3. Penghalang 2 (penentu): kelengkapan bundle menuntut pelampiran parent chat utama secara utuh. Privacy review membuktikan kredensial aman teredaksi, tetapi residu non-kredensial (alamat wallet publik, hash transaksi, angka keuangan, substansi proyek lain, nama, handle) terlalu luas — dan tidak ada bentuk parsial yang sah menurut aturan kit. Tommy menolak risiko itu (Keputusan B).
4. Force_Last terverifikasi AMAN untuk percobaan yang ditolak intake — tetapi itu tidak lagi relevan setelah B ditolak, karena bundle yang sah tidak dapat diproduksi tanpa parent chat.

## Pelajaran permanen untuk kandidat kompetisi berikutnya

1. **Bukti lengkap sejak awal, bukan ditambal di akhir.** Sejak bundle PERTAMA: lampirkan system prompt sebagai file, deklarasikan prompt sebagai SATU pesan verbatim orangnya (bukan gabungan/ringkasan), dan pastikan sesi builder menampilkan baris anchor penuh di dalam sesinya.
2. **Rantai parent adalah keputusan desain sejak hari pertama.** Run handed-off di bawah aturan FULL_CONTEXT (sejak 18 Nov 12:00 UTC) menuntut parent chat sampai 4 link, utuh, ≤64 MB. Kompetisi berikutnya: pertimbangkan struktur sesi yang rantainya pendek dan bersih dari konteks sensitif sejak awal — parent chat chat utama yang memuat semua proyek adalah liabilitas privasi, bukan sekadar teknis.
3. **Klasifikasi bukti (a)–(e) sejak awal.** Bukti asli / salinan autentik / sebagian / tidak tersedia / jalur resmi — rekonstruksi teknis tidak pernah menaikkan kelas bukti, dan bukti pengganti dilarang mutlak (aturan kit dan mandat Tommy sejalan).
4. **Kuota reputasi adalah gerbang jadwal.** `can_submit` berbasis reputasi dapat mengunci tanpa pemberitahuan dan tanpa langkah pemulihan dari sisi akun — persiapan kandidat harus selesai jauh sebelum deadline, dan keputusan submit tidak boleh bergantung pada pemulihan yang belum terjadi.
5. **Verifikasi semantik aturan dari kode/teks resmi, bukan asumsi.** Force_Last untuk submission ditolak-intake berhasil diverifikasi tuntas (RULES + kode server di kit + riwayat empiris akun) — pola verifikasi yang sama wajib dipakai untuk setiap aturan yang menentukan risiko penggantian entri.
6. **Blind test lokal mengukur replika rubrik, bukan juri.** Dua kemenangan blind 0,80–0,20 mereplikasi satu sama lain — itu bukti konsistensi internal, bukan bukti peningkatan peringkat resmi, dan tidak pernah boleh dikutip sebagai bukti TOP 5.

## Sinkronisasi MUSE AI LAB (18 Nov 2026, 22:29 WIB)

Laporan resmi Muse 1 mengenai penutupan kampanye ini diterima Tommy dan diteruskan ke Kimo malam yang sama. Isinya KONFIRMATIF terhadap keputusan G2 dan arsip ini — status final, enam pelajaran, dan batas otorisasi sama persis; tidak ada fakta baru dan tidak ada konflik substansi. Enam pelajaran versi Muse 1 (diadopsi berdampingan dengan versi di atas): (1) kelengkapan bukti sejak bundle pertama; (2) rantai parent pendek, bersih, bebas konteks sensitif tak perlu; (3) jangan membangun kandidat produksi sebelum seluruh persyaratan bukti dan kelayakan terpenuhi; (4) blind test = bukti pembanding, bukan jaminan hasil server atau TOP 5; (5) risiko Force_Last diperiksa sebelum mempertimbangkan submission baru; (6) audit privasi dan kesiapan bundle = gerbang wajib sebelum produksi.

Standar kompetisi berikutnya (dari sinkronisasi yang sama, berlaku untuk setiap kompetisi aktif): posisi & skor terbaru, jarak ke TOP 5, kriteria penilaian resmi, benchmark kompetitor teratas, kelemahan berbasis bukti, rencana peningkatan yang dapat diuji, risiko & gerbang persetujuan sebelum tindakan. Untuk entri yang dibekukan/dikunci atas keputusan Tommy (v2.1, Git Forge), standar ini terpenuhi lewat pemantauan dan dokumentasi status — bukan lewat tindakan.

Catatan transparansi: badan cron pemantau Token Radar disesuaikan cakupannya menjadi monitoring peringkat/cutoff/status murni pada 22:27 WIB atas keputusan G2 Tommy sendiri (pesan 22:25), SEBELUM sinkronisasi ini tiba; sinkronisasi melarang perubahan jadwal/konfigurasi tanpa persetujuan baru — tidak ada perubahan lebih lanjut yang dibuat.

## Yang tetap berjalan

- v2.1 berdiri: #123/12.020, 94,8037%, interval 93,31–96,30 (potret 18 Nov 21:54 WIB) — tepi garis saring final, dinilai ulang otomatis di fase final.
- Pemantauan read-only: leaderboard harian + cek hasil final 29 Des 2026 (jadwal yang sudah ada).
- Tidak ada tindakan lanjutan untuk v2.2 tanpa keputusan baru Tommy yang membuka kembali salah satu dari B/C/D.
