# TOKEN RADAR — MODEL & ARCHITECTURE (entry v2.1 "Launch Radar")

Label bukti per bagian dinyatakan di judul. Kode lengkap dirujuk, tidak disalin utuh —
file aslinya tercantum di EVIDENCE-INDEX.md dan ikut diunggah sebagai lampiran.

## 1. Struktur repositori (VERIFIED — dibaca dari repo beku `~/workspace/makefun/token-radar-v2/`)

```
token-radar-v2/
  main.ts                  — program utama Node (74 baris): memuat model, menjalankan penilaian, mencetak dossier
  dashboard/
    00-model.js            — SELURUH model (363 baris): dipakai bersama oleh program dan dashboard (satu sumber kebenaran)
    (file dashboard lain)  — tampilan: papan peringkat 204 baris, halaman detail per protokol, plot scatter, tabel farm
  (file kit standar)       — LICENSE, competition scaffolding dari kit resmi
```
Dossier tersubmit: 1.450.170 byte, SHA-256 e5abae25… (VERIFIED dari respons API submission).
Sifat: **deterministik penuh** — input sama selalu menghasilkan output byte-identik (dibuktikan dua run pada kandidat v2.2; REPORTED untuk v2.1 dari dokumen build).

## 2. Alur kerja model (VERIFIED dari deskripsi kode di dokumen build + briefing)

1. **Data masuk:** snapshot protokol pra-token (TVL, perubahan TVL 7 hari, umur protokol, keluarga/kategori) dan set pembanding protokol yang sudah ber-token dan diperdagangkan (mcap + TVL aktual).
2. **Saringan layar (screen):** mengeluarkan kategori Bridge / Canonical Bridge / Liquid Staking / Liquid Restaking / Restaked BTC / CEX; pola nama wrapped/staked; sufiks versi; prefiks bursa. Daftar pantau (watchlist) selalu dipertahankan.
3. **Penilaian harga:** regresi kuadrat-terkecil pada peer yang diperdagangkan:
   `log10(mcap) = a + b·log10(TVL) + c·(perubahan 7 hari, winsorised ±40%) + d·log10(umur)`.
   Intersep per keluarga disusutkan (shrinkage) dengan faktor `n/(n+8)`. Prediksi dijepit (clamp) ke pita persentil 1–99 dari rasio mcap/TVL set yang diperdagangkan.
4. **Peredaman pertumbuhan:** koefisien pertumbuhan (c) didemping oleh hasil uji buta internal program sendiri (faktor 1 / 0,5 / 0,25; dibatasi ±0,3 dex).
5. **Interval:** dari residu terpusat, dicampur menurut keluarga × tersil TVL.
6. **Bukti tercetak:** program mencetak hasil uji buta internalnya sendiri — fit ulang 5-fold (fold ditentukan hash slug), seperlima protokol disembunyikan dan dihargai buta, dibandingkan baseline kelipatan-median naif.
7. **Verdict farm berbiaya:** tabel gas per rantai (contoh: ETH $6,40; Base $0,12; Solana $0,03); ukuran posisi 0,025% dari TVL, diker collar $250–$20.000, batas keras $30.000; rencana 42 hari.

## 3. Parameter utama (VERIFIED/REPORTED dari dokumen build)

| Parameter | Nilai |
|---|---|
| Winsorising perubahan 7 hari | ±40% |
| Shrinkage intersep keluarga | n/(n+8) |
| Clamp prediksi | persentil 1–99 rasio mcap/TVL peer |
| Cap koefisien pertumbuhan | ±0,3 dex (setelah damping) |
| Ukuran posisi farm | 0,025% TVL, collar $250–$20.000, cap $30.000 |
| Horizon rencana farm | 42 hari |
| Cakupan pita terukur (v2.1) | 78,4% (label dossier menyatakan target 80% — ketidakcocokan ini cacat #1 di E3) |
| Median error harga (v2.1) | ×3,6548 |

## 4. Asal data (VERIFIED dari kit — dikoreksi 29 Nov 2026)

Program membaca **snapshot tersegel milik penyelenggara** di `/input/snapshot.json` saat penilaian: data DefiLlama yang dibekukan house (758 protokol TVL ≥ $5 juta; 40 watchlist; 10 field per protokol — dirinci di OFFICIAL-RULES.md). Program TIDAK memanggil API eksternal dan TIDAK membawa snapshot sendiri; snapshot house tidak berubah selama kompetisi, jadi sifat "statis" entry berasal dari snapshot tersegel itu, bukan dari pembekuan di sisi kami. (Versi awal bagian ini keliru menyebut data dibekukan ke dalam repo; diperbaiki mengikuti teks kit.)

## 5. Riwayat versi (REPORTED dari dokumen internal; v2.1 VERIFIED via API)

| Versi | Tanggal | Isi |
|---|---|---|
| Konsep (7 konsep) | 14 Nov 2026 | Turnamen konsep buta Konsep Juri Kimo (radar-concepts/) |
| Build awal (radar-entry/, token-launch-radar/) | 14 Nov 2026 | Dua build awal; submission awal akun dibuat pada periode ini (total "entries made 3" per status CLI 18 Nov) — ID/rate-nya tidak tersimpan (lihat ENTRY-IDENTITY.csv) |
| **v2.1** | submit 17 Nov 2026 15:53 WIB | Arsitektur final: model bersama 00-model.js + bukti tercetak. Commit 1a6e00b. Rate 94,8037% (20-0-0), tidak berubah sejak itu |
| v2.2 (kandidat) | 17–18 Nov 2026 | Commit 16bf39e di repo scratch: BAND_CAL 1,07; scatter ke dalam lipatan; pengungkapan keluarga kecil. Menang uji buta lokal 0,80–0,20. TIDAK PERNAH disubmit; kit check resmi + audit transkrip tidak pernah dijalankan |
| Penutupan kampanye | 18 Nov 2026 22:25 WIB | Keputusan G2 pemilik akun: v2.1 dipertahankan sampai hasil final; repo dibekukan; pemantauan read-only |

Alasan penutupan (fakta internal, REPORTED): (1) saat itu `can_submit=false` (kuota reputasi akun); (2) penentu — bundle sah v2.2 menuntut pelampiran transkrip parent chat utama secara utuh; residu privasi non-kredensial (wallet publik, hash tx, angka keuangan, substansi proyek lain) dinilai terlalu luas dan aturan kit tidak mengizinkan bentuk parsial.
