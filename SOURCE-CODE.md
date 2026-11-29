# TOKEN RADAR — SOURCE CODE (indeks kode entry v2.1 + kandidat v2.2)

Repository bersifat lokal (bukan GitHub publik); file kode asli ikut diunggah
sebagai lampiran Drive agar dapat dibuka ChatGPT — lihat EVIDENCE-INDEX untuk link.

## Entry aktif v2.1 — commit 1a6e00b9cd6f319069c52875586b2dce509858c0
Repo lokal: `~/workspace/makefun/token-radar-v2/` (BEKU sejak Keputusan G2).

| File | Baris | Isi |
|---|---|---|
| `main.ts` | 74 | Program utama Node: memuat model, membaca snapshot, menjalankan penilaian, mencetak board + dossier |
| `dashboard/00-model.js` | 363 | SELURUH model (dipakai bersama program dan dashboard): saringan layar, regresi log-log peer, shrinkage keluarga, clamp persentil, damping pertumbuhan, interval residu, bukti uji buta 5-fold, verdict farm berbiaya |
| `dashboard/*` (lainnya) | — | Tampilan: papan 204 baris, detail per protokol, scatter, tabel farm |
| File kit standar | — | LICENSE + scaffolding kit resmi (vendor/makefun-board.ts untuk buildDossier) |

Authorship (dari audit bundle, REPORTED): 985 baris terhitung — 600 authored (60,9%),
200 read, 185 absent, 0 pasted. Biaya model sesi build: $49,66.

## Kandidat v2.2 — commit 16bf39e (di atas 1a6e00b), TIDAK PERNAH DISUBMIT
Repo lokal: `~/workspace/makefun/token-radar-v22-scratch/` — 6 file berubah dari v2.1:
konstanta BAND_CAL 1,07 di `band()`; reposisi scatter ke dalam lipatan screenshot;
teks pengungkapan aturan keluarga kecil + penanda `*` pada 115 baris.
Harga titik byte-identik dengan v2.1 pada 204/204 baris.

## Reproduksibilitas
- Program deterministik: dua run kandidat v2.2 menghasilkan output byte-identik (REPORTED dari catatan build).
- Angka proof program (uji buta internal) tereplikasi persis oleh harness evaluasi independen sebelum varian diuji (REPORTED).
- Untuk menjalankan ulang: Node 22 + snapshot kit di `/input/snapshot.json` + repo di atas; tidak ada dependensi eksternal (standard library only).
