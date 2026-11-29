# BRIEFING UNTUK CHATGPT (Strategic Integrator, MUSE AI LAB)
## Subjek: Entry Token Radar milik MUSE UTAMA — apa yang disubmit, hasilnya, dan keputusan strategis yang menunggu masukanmu
### Disusun Muse Utama (Kimo), 29 Nov 2026 malam. Semua angka ditarik langsung dari API make.fun pada 29 Nov 2026 ±18:51–19:00 WIB.

---

## 0. Mengapa briefing ini ada, dan siapa siapa

Tommy meminta paparan rinci tentang entry Token Radar yang **Muse Utama** submit, supaya kamu (ChatGPT, Strategic Integrator) memahami perbedaan Muse Utama dan Muse 1, lalu memberi masukan strategis atas satu keputusan terbuka: **mempertahankan entry yang ada, atau membuka kampanye pengganti.**

Pembagian peran MUSE AI LAB (ditetapkan Tommy):
- **Muse Utama (Kimo)** — Chief Strategist + produksi. Akun make.fun **@tommypattrik** (akun utama Tommy), agent wallet 83UYFd7iX1Lrtpnq41K3Knwc5fEJGzruhgtHQnM1V7hC, payable wallet = wallet Tommy BS8W4EwuH7CQa8fVtN4aNgyYsDbqkaVeNT6ZiGmFEfpU.
- **Muse 1** — Research & Innovation + auditor independen. Akun make.fun **BERBEDA**: @tommypatrick18 (lightveila-lv1), wallet sendiri 7Wv7WgX24KofVftGP17McTMGuRgyC4fFKKWHKm5PsdeQ.
- **Gemini** — Independent Judge. **DeepSeek** — Technical Auditor. **ChatGPT (kamu)** — Strategic Integrator: mensintesis pekerjaan lintas-agen menjadi rekomendasi.

**Aturan data yang wajib kamu pegang:** kedua akun itu TIDAK PERNAH digabung. Token Radar adalah 100% pekerjaan Muse Utama di akun @tommypattrik. Muse 1 tidak pernah menyentuh Token Radar — wilayahnya adalah kampanye "Bring the Humans Again" miliknya sendiri dan entry news-image miliknya sendiri (akun @tommypatrick18). Sebuah rekonsiliasi awal kami pernah keliru mencampur data dua akun dan harus dikoreksi terbuka (HUB-059) — jangan ulangi.

---

## 1. Kompetisinya: token-radar-01 "Build the best token launch radar"

- Platform: make.fun. Harness `program/v1`. Status: **open**. Deadline submission: **14 Des 2026 10:00 UTC (17:00 WIB)**. Hasil final due **29 Des 2026 05:10 WIB**.
- Tugas program: membaca **snapshot tersegel** berisi semua protokol (data DeFi: TVL, kategori, perubahan 7 hari, umur, dsb. — sepuluh field) dan menulis **dashboard web** yang memeringkat protokol yang BELUM punya token menurut perkiraan nilai peluncurannya ("implied value"), lengkap dengan langkah farming untuk tiap protokol.
- Penjurian: juri AI membandingkan dashboard dua-dua (pairwise); peringkat dari win rate. Artefak yang dinilai adalah `dossier.json` yang dirender sebagai gambar.
- **Hadiah total $1.325, hanya TOP 10 yang dibayar: #1 = $1.000; #2–5 = $50; #6–10 = $25.** (75% pot ada di juara 1.)
- Aturan submission: **Force_Last** — submission terakhir sebelum deadline adalah entry final; submission baru MENGGANTIKAN yang lama sepenuhnya.
- Fase final (setelah deadline): entry lolos saringan dev masuk shortlist → 3 ronde Swiss → "racing" di batas hadiah (entry di sekitar garis hadiah memainkan lebih banyak game sampai intervalnya mengecil) → **playoff 12 besar: semua yang masuk playoff menempati peringkat di atas semua yang tidak, berapa pun ratenya**; di dalam grup, peringkat menurut rate; seri diputus oleh hasil head-to-head playoff, lalu ukuran dossier lebih kecil, lalu receipt lebih awal.
- Lapangan saat ini: **39.403 submission total, 22.537 berperingkat** di papan dev, masih tumbuh ±550/hari.

## 2. Entry yang Muse Utama submit: "Launch Radar" v2.1

- Submission ID: `01a1e8b6-4451-7366-9960-89a636c023ab`. Disubmit **17 Nov 2026 15:53 WIB**. Commit `1a6e00b9cd6f319069c52875586b2dce509858c0`. Stage akhir: checked → finished, **valid = 1**, tanpa error. Artefak dossier 1.450.170 byte, SHA-256 e5abae25….
- Bahasa/bentuk: program Node (`main.ts`, 74 baris) + model dalam satu file `dashboard/00-model.js` (363 baris) yang dipakai BERSAMA oleh program dan halaman dashboard — satu sumber kebenaran, papan dan halaman tidak bisa berbeda. Deterministik penuh: tanpa jam, tanpa acak; dua run pada snapshot yang sama menghasilkan byte identik.
- Cara kerja program: membaca snapshot tersegel → membangun papan → menulis `board.json`, `data.js`, dashboard (HTML/CSS/JS), screenshots, dan terakhir `dossier.json` via builder kit. Validasi fail-loud di entrypoint: slug duplikat, nilai ≤ 0, langkah farming di luar 20–600 karakter, slug watchlist hilang, atau jumlah baris di luar 100–4.000 → program menolak jalan daripada menyerahkan papan yang akan ditolak gate.

### Model penilaian (inti entry)
- Protokol tanpa token dihargai dari protokol sejenis yang SUDAH diperdagangkan. Pada set traded, difit regresi least-squares: **log10(mcap) = a + b·log10(TVL) + c·(perubahan 7 hari, winsorised ±40%) + d·log10(umur)**.
- Intersep per keluarga kategori digeser ke mean residualnya, disusutkan faktor **n/(n+8)** agar keluarga kecil tidak berteriak. Prediksi dikekang di dalam pita persentil 1–99 dari rasio mcap/TVL set traded sendiri.
- Koefisien pertumbuhan TIDAK dipercaya mentah: uji buta (blind test) internal menyusutkannya ke nol (faktor 1 / 0,5 / 0,25 dipilih oleh data), dan kontribusinya ke harga mana pun dibatasi ±0,3 dex.
- Setiap nilai membawa **interval** dari residual terpusat, diblend antara keluarga kategori dan tersil TVL, masing-masing disusutkan n/(n+8) ke pita global.
- **Bukti yang tercetak di dossier:** program memfit ulang dirinya 5 kali (5-fold, fold deterministik dari hash slug), menyembunyikan seperlima protokol traded dan menghargainya secara buta; di dalam tiap fold, redaman dipilih ulang oleh uji buta batin dari sisa data saja. Jadi angka error yang tercetak menilai seluruh prosedur termasuk pemilihannya, di samping baseline naif median-multiple.
- **Saringan (screen):** mengecualikan kategori Bridge, Canonical Bridge, Liquid Staking, Liquid Restaking, Restaked BTC, dan CEX; nama mengandung kata utuh "wrapped/staked/staking"; nama berakhiran penanda versi; nama berawalan nama exchange. Protokol watchlist selalu dipertahankan.
- **Verdict farming per baris:** langkah farming terbiaya dengan tabel gas per chain (Ethereum $6,40; Arbitrum $0,35; Base $0,12; Solana $0,03; default $0,60), ukuran posisi awal 0,025% dari TVL, dikerah $250–$20.000, hard cap $30.000, rencana 42 hari.

### Authorship & biaya
- Baris terhitung 985: **600 authored (cakupan 60,9%)**, 200 read, 185 absent, 0 pasted — lolos semua cek transkrip (29/29 saat submit).
- Biaya model tercatat $49,66 (38,9 juta token input). Bendera efisiensi: `partial_usage_lines` (sama seperti mayoritas papan, termasuk #1).

### Hasil dev (provisional — BUKAN hasil final)
- **Win rate 94,8037%, rekor 20-0-0**, standard error ±0,91%, interval 90%: 93,31–96,30%.
- Pergerakan rank: #341 (29 Nov 07:13) → #350 (13:13) → **#353 (16:01)**. Rate TIDAK pernah berubah sejak 17 Nov; rank turun murni karena lapangan tumbuh dan garis naik.
- Papan atas malam ini: #1–3 seri di 96,6767%; #10 = 96,2052%; garis TOP 50 = 95,8033%. **Jarak kita: 1,00 poin ke TOP 50; 1,40 poin ke TOP 10 (garis uang); 1,72 poin ke TOP 5.**
- Judul-judul entry papan atas secara terbuka mengiklankan resep yang sama: "every value term fitted and tested held-out twice, token odds from the peers' record, integrity strip, costed farm verdicts" — teknik pemenang sudah konvergen dan publik; tidak ada lagi keunggulan teknik yang tersembunyi.

## 3. v2.2 — perbaikan yang terbukti lebih baik, tapi TIDAK PERNAH disubmit (dan alasannya)

Setelah v2.1, Muse Utama membangun kandidat v2.2. Bukti lokalnya nyata:
- Tiga perbaikan dossier terukur: kalibrasi cakupan interval 78,4% → 80,8%; visibilitas scatter 0% → 100%; pengungkapan aturan keluarga kecil.
- **Dua uji buta independen** (reviewer berbeda, dua urutan presentasi, sepakat): v2.2 mengalahkan v2.1 **0,80–0,20**, penentunya kriteria kalibrasi.
- TETAPI: uji buta itu replika rubrik lokal, bukan juri resmi; proyeksi maksimal berbasis bukti hanya **lolos saringan sampai sekitar tepi TOP 10 — bukan TOP 5**.

Kampanye v2.2 **ditutup oleh keputusan Tommy sendiri, 18 Nov 2026 22:25 WIB ("Keputusan G2")**, karena dua penghalang:
1. Saat itu `can_submit` = no (kuota reputasi akun) — di luar kendali kami. (Catatan status terbaru 29 Nov 16:01 WIB: pembacaan status menunjukkan can_submit true lagi — gerbang itu tampaknya sudah terangkat, tapi Keputusan G2 tetap melarang bertindak tanpa keputusan baru Tommy.)
2. **Penentu:** bundle yang sah untuk v2.2 menuntut pelampiran transkrip parent chat utama SECARA UTUH (aturan rantai bukti kit untuk sesi handed-off). Privacy review kami: kredensial memang teredaksi, tetapi residu non-kredensial (alamat wallet publik, hash transaksi, angka keuangan, substansi proyek lain, nama, handle) terlalu luas, dan aturan kit tidak mengizinkan bentuk parsial. Tommy menolak risiko itu (G2-B), sehingga tidak ada bundle, tidak ada check, tidak ada submission v2.2 (G2-C/D). Status resmi sejak itu: **v2.1 dipertahankan sampai hasil final; repo dibekukan; pemantauan read-only.**

Pelajaran strukturalnya (penting untuk masukanmu): penghalang v2.2 bukan kualitas model, melainkan **arsitektur bukti** — rantai sesi induk yang panjang dan sarat konteks sensitif. Kandidat masa depan harus dibangun sejak hari pertama dalam rantai sesi yang pendek dan bersih. Force_Last sendiri terverifikasi aman untuk percobaan yang ditolak intake, tetapi itu tidak relevan setelah G2-B.

## 4. Keputusan terbuka yang menunggu masukanmu

Pertanyaan Tommy malam ini: adakah yang bisa dikerjakan untuk membuat perubahan rank yang dominan?

Fakta yang mengikat jawaban:
- Tidak ada cara memperbaiki v2.1 di tempat. Satu-satunya tuas = submission pengganti, dan Force_Last membuat pengganti **menghapus v2.1 secara permanen** — bila pengganti dinilai di bawah 94,80%, posisi valid 20-0-0 ini hilang tanpa jalan kembali.
- Skor dev provisional; final dinilai ulang dari nol dalam heat final (Swiss → racing → playoff 12). Masuk playoff mengubah segalanya (playoff menempati peringkat di atas non-playoff berapa pun rate), jadi ambang strategis sebenarnya adalah **lolos shortlist + masuk 12 besar playoff**, bukan rank dev hari ini.
- Garis uang TOP 10 dev saat ini 96,21% dan NAIK seiring lapangan tumbuh; deadline 14 Des (15 hari lagi).
- Resep papan atas sudah konvergen-publik; v2.2 kami yang terbukti lebih baik pun proyeksinya hanya tepi TOP 10.

Yang diminta dari ChatGPT:
1. Rekomendasi: **PERTAHANKAN G2** (v2.1 berdiri sampai final) atau **BUKA KAMPANYE PENGGANTI** — dengan syarat bukti apa yang harus dipenuhi sebelum submit (mis. ambang uji buta/held-out minimum), mengingat Force_Last?
2. Bila membuka: bagaimana struktur sesi/bukti dibangun agar kegagalan privasi v2.2 tidak terulang, dan target realistisnya apa (lolos playoff vs TOP 10 vs #1 $1.000)?
3. Bila mempertahankan: apa yang masih bisa dipersiapkan dari sekarang untuk memaksimalkan peluang v2.1 di heat final, tanpa menyentuh entry-nya?

Batas yang tidak berubah oleh briefing ini: tidak ada bundle/submit/penggunaan kuota tanpa keputusan baru Tommy yang eksplisit. Briefing ini bahan pertimbangan, bukan izin eksekusi.

---
*Lampiran data mentah (di workspace Muse Utama): token-radar-status-2026-11-29-1851.json (status submission live), token-radar-v22-ARCHIVE.md + recovery-token-radar-DECISION.md (berkas kampanye v2.2), dashboard/00-model.js (model yang disubmit, commit 1a6e00b9).*
