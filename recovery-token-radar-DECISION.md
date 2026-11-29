# LAPORAN KEPUTUSAN — Persiapan Read-Only Token Radar v2.2

**Tanggal:** Rabu, 18 November 2026, 21:49–21:57 WIB · **Otorisasi:** Tommy, 18 Nov 21:48 WIB (persiapan read-only).
**Batas keras dipatuhi:** repo utama `token-radar-v2/` tidak diubah (HEAD tetap `1a6e00b`, status bersih, terverifikasi sebelum & sesudah); submission v2.1 tidak disentuh; kandidat v2.2 dibekukan selama pengujian; **nol kuota dipakai, nol submit/resubmit**.

## Pembekuan kandidat (FAKTA)
- Scratch `token-radar-v22-scratch/` pada awal pengujian: commit `16bf39e41b8ac756b011ddd8f44cf3d5860c7544`, `git status` bersih, hash agregat pohon file (md5 atas md5sum terurut) `23f0e0f9d89d43ad4c887cfb48850464`.
- Pada akhir pengujian: commit, status, dan hash agregat **identik** — tidak ada perubahan, sengaja maupun tak sengaja.

---

## 1. KIT CHECK RESMI TERBARU (FAKTA)

- Kit dipakai: unduhan resmi segar dari `https://make.fun/c/token-radar-01/kit` pada 18 Nov 21:49 WIB (6.349.680 byte) → `~/workspace/makefun/kit-fresh-2026-11-18/`; `harness_version` = `harness@6cd2f7103e5cc31f28573f71a7e208d605616f58b034ff6d32bbc81b30d8d945 node v26.13.1` — lebih baru dari kedua salinan lokal (17 Nov: `harness@178554e7…`; salinan lama: `harness@dbc4af3…`).
- Perintah: `makefun check --kit <kit-2026-11-18> --repo token-radar-v22-scratch` pada commit `16bf39e`.
- Hasil per check (tanpa transkrip): **PASS** — jendela kompetisi terbuka; ukuran repo dalam batas intake (12 file, 1.082.916 byte); LICENSE MIT (SPDX, OSI-approved); entrypoint `main.ts` memilih node22 yang diterima; akar sejarah = beacon root `b448439f…` (drand round 34033163, 17 Nov 08:07:33 UTC, setelah pembukaan). **SKIP** — prasyarat lingkungan (bukan wewenang check), strategi (tidak diminta kompetisi ini), committed_secret (tidak ada --dotenv). **FAIL (1)** — `transcripts_present` ("no transcripts were uploaded") — item kelas at-submission: profil **identik** dengan kit check v2.1 yang kemudian diterima server (5 pass, 1 fail `transcripts_present`, 14 skip, 3 at-submission). **SUBMISSION (3)** — catatan sisi-submit standar (wallet anchor, bundle --source, keunikan file).
- Dengan transkrip disuplai (lihat §2), check yang sama menyisakan hanya fail kelas record-bundle: `thinking_priced` (baris usage tidak melekat pada file lepas — melekat saat bundle via `--muse-usage`) dan `transcripts_run_record` (tidak ada manifest pada file lepas). Keduanya artefak mode file-lepas, bukan cacat kandidat.

## 2. AUDIT TRANSKRIP (FAKTA)

Sesi yang menulis kode entri (teridentifikasi dari isi sesi, bukan tebakan):
- v2.1: `e5a64db8-…` dan `c6f33cd4-…` (builder v2, 17 Nov pagi) — set yang sama dengan bundle v2.1 yang diterima.
- v2.2: `bb703ea2-f7d2-4b28-a3d8-21f372b41a10` (dibuat 17 Nov 10:26:31 UTC; satu-satunya sesi yang menulis ke-4 file dashboard scratch; 21 penyebutan BAND_CAL).

Hasil gerbang transkrip kit terbaru atas set 3 sesi (check `--transcripts`):
- **`thinking_in_window`: PASS** — seluruh 593 timestamp berada di antara pembukaan (14 Nov 10:00 UTC) dan penerimaan; 3 sesi terparse valid, 828 pesan, 450 hasil tool masing-masing menjawab panggilannya.
- **`thinking_reproduces`: PASS — 59,4%** (586 dari 986 baris terhitung berstatus authored, 0 pasted; ambang ≥30%). `main.ts` memiliki 49 baris authored. (Sebagai konteks: sesi v2.2 sendirian hanya 54/986 = 5,4% — wajar, karena ia hanya menulis delta 6 file di atas kode v2.1; angka yang berlaku adalah set lengkap, sesuai aturan "sertakan setiap sesi yang menulis kode entri".)
- **`thinking_fresh` (anchor): CATATAN, bukan penolakan** — 532 dari 586 baris terkredit (90,7%) berasal dari sesi yang menampilkan baris anchor penuh (`makefun anchor b448439f… round 34033163`) sebelum tulisan terhitung pertamanya; **sesi v2.2 (54 baris terkredit) tidak pernah menampilkan baris anchor penuh** — di dalamnya hanya ada kutipan parsial "makefun anchor: drand round 34033163". Teks check sendiri: *"This is a note: the entry is not rejected, and its reward, if it places, is paid as any other."*
- **Turns:** PASS (234 turn asisten berisi teks/thinking; minimum 5). **Multi-message authorship:** PASS (app.js dibentuk 33 pesan tulis/edit).

**Keterbatasan yang ditemukan (FAKTA, dilaporkan apa adanya):** di bawah aturan kit terbaru, bundle transkrip yang utuh **belum bisa ditulis** dari file-file sesi yang ada: alat bundle menolak karena (a) tidak ada sesi yang membawa system prompt harness (aturan baru: entri diterima sejak 18 Nov 12:00 UTC tanpa system prompt = ditolak) dan (b) rantai parent chats menuju prompt asli tidak terbawa file sesi induk (file sesi agen utama adalah irisan pasca-kompaksi). Bundle v2.1 lolos pada 17 Nov di bawah kit lama (kit.19) dengan record yang dinyatakan lengkap. Menutup celah ini adalah pekerjaan produksi bundle di saat submit — membutuhkan file system prompt dari agen utama dan/atau file sesi rantai induk — **bukan** perubahan pada substansi v2.2, dan tidak dikerjakan malam ini (di luar mandat read-only; tidak ada bundle yang dikirim ke mana pun).

## 3. BLIND TEST RONDE 2 (FAKTA)

- Reviewer: subagent independen BARU (belum pernah menilai pasangan ini), hanya membaca dua dossier anonim (label diacak dengan lemparan acak OS; kunci tersegel dan dibuka SETELAH vonis terkunci di `/tmp/blind-r2/VERDICT.md`).
- Hasil: **v2.2 menang 0,80 — v2.1 0,20**, dan **kedua panggilan (urutan A→B dan B→A) sepakat penuh** — mereplikasi persis agregat ronde 1 (0,80–0,20, reviewer berbeda).
- Margin per kriteria (konsisten dua panggilan): K1 radar — v2.2 +1 (pengungkapan keluarga kecil di permukaan); **K2 model & kejujuran kalibrasi — v2.2 +3 (KRITERIA PENENTU)**: papan v2.2 terukur 81% terhadap target 80% yang dinyatakannya + derivasi BAND_CAL tertulis terbuka, vs v2.1 terukur 78% terhadap klaim 80% yang sama dan caption "narrowed and re-centred" yang tak didukung kode; K3 farm — seri (struktur, gas, biaya identik; ukuran posisi berbeda mekanis mengikuti lebar pita); K4 dashboard — v2.2 +1 (scatter terlihat di bingkai detail); K5 keseluruhan — v2.2 +1.
- Angka proof bertahan sebagaimana disyaratkan: cakupan uji buta **80,8% ≥ 80%**; median error **×3,6548 ≤ ×3,65** (tidak berubah dari v2.1); harga titik 204/204 byte-identik.

## 4. CUTOFF & KUOTA (FAKTA — ditarik 18 Nov 21:54–21:56 WIB)

Leaderboard resmi (12.020 entri total, 11.842 berperingkat, fase dev):
- v2.1 kita: **peringkat 123**, rate **94,8037%**, interval 90% **93,3107–96,2967**, prize_eligible=true.
- **Garis saring final (low peringkat 40): 94,0016%** → celah low kita tetap **0,69 poin**.
- **Cutoff TOP 10 (rate): 95,965%** → celah rate **1,16 poin**. #1: nyx77, 96,5208%.
- Kuota (CLI `status`, read-only): **`can submit now: no`** — alasan resmi kuota reputasi akun; hard limit tersisa **17 dari 20**; kuota harian 3/3; entries made 3 (kept 2). Tidak berubah dari cek 21:52 WIB. Server: tidak ada langkah akun yang menaikkannya; penimbangan ulang tanpa pemberitahuan.

## 5. PENILAIAN 5 SYARAT KUMULATIF LAYAK SUBMIT (§5C recovery-token-radar.md)

| # | Syarat | Vonis | Bukti |
|---|---|---|---|
| 1 | `can_submit = true` + submit ≥48 jam sebelum deadline (batas internal 12 Des) | **BELUM TERPENUHI** | `can_submit=no` (reputasi) per 21:54 WIB. Batas 12 Des belum tercapai — syarat masih bisa terpenuhi bila reputasi pulih. |
| 2 | Kit check kit-terbaru: tidak ada fail selain item at-submission; replikasi 7/7 | **TERPENUHI** (dengan catatan §1) | Check kit 18 Nov: semua check repo PASS; satu-satunya fail `transcripts_present` = item at-submission, profil identik v2.1 yang diterima. Gerbang replikasi 7/7 dari catatan build; scratch byte-identik sejak build itu (hash pembekuan cocok). Catatan: kelengkapan record bundle di bawah aturan kit baru (system prompt + rantai parent) adalah tugas produksi bundle saat submit, bukan fail check pada kandidat. |
| 3 | Audit transkrip: in_window PASS + reproduces ≥30% | **TERPENUHI** | in_window PASS (593 timestamp dalam jendela); reproduces **59,4%**. Residual: catatan `thinking_fresh` — sesi v2.2 tidak menampilkan baris anchor penuh (90,7% baris terkredit ter-anchor); menurut teks check sendiri ini bukan penolakan dan hadiah dibayar seperti biasa. |
| 4 | Blind ronde 2 (reviewer segar, dua urutan): v2.2 menang / agregat ≥0,60; angka proof bertahan | **TERPENUHI** | v2.2 **0,80** (≥0,60), kedua urutan sepakat; cakupan 80,8% ≥ 80%; median error ×3,6548 ≤ ×3,65. |
| 5 | Persetujuan eksplisit Tommy untuk submit | **BELUM TERPENUHI** | Belum diberikan — persetujuan 21:48 WIB hanya untuk persiapan read-only ini. |

**Pemicu BERHENTI yang terpicu: TIDAK ADA.** (Kuota masih false tetapi batas 12 Des belum tiba; tidak ada fail kit/transkrip pada substansi yang tak bisa diperbaiki tanpa mengubah v2.2; blind ronde 2 tidak berbalik — justru menguat; HOLD memang default yang berlaku.)

## OBSERVASI
- Dua reviewer buta independen, dua hari berbeda, metode sama: agregat identik 0,80–0,20 dengan kriteria penentu yang sama (K2, kalibrasi). Konsistensi ini menaikkan keyakinan bahwa keunggulan v2.2 atas v2.1 nyata *menurut replika rubrik lokal* — tetap bukan angka juri server.
- Garis saring tidak bergerak sejak 17 Nov malam (94,00 → 94,0016): field papan atas jenuh sementara; celah 0,69 seluruhnya masih soal rate.
- Aturan transkrip server mengencang di antara v2.1 (17 Nov, kit.19) dan hari ini (kit terbaru): system prompt + rantai parent chats kini syarat record yang utuh. Ini risiko produksi baru untuk SETIAP submit mendatang dari sesi-sesi lama, bukan khusus v2.2.

## HIPOTESIS
- HIPOTESIS (dari analisis pemulihan, tetap belum terverifikasi server): bila juri server menimbang seperti replika rubrik lokal, tiga perbaikan v2.2 menaikkan rate ≥ +0,69 menuju lolos saring. Tidak ada bukti server untuk angka ini; blind lokal n=2 reviewer tidak bisa memberi probabilitas.

## REKOMENDASI
1. v2.2 dinyatakan **siap secara bukti** pada 3 dari 5 syarat (kit check, transkrip, blind ronde 2). Dua syarat tersisa berada di luar kendali persiapan: pemulihan kuota reputasi dan persetujuan submit Tommy.
2. Bila `can_submit` pulih sebelum 12 Des 17:00 WIB: pekerjaan bundle harus lebih dulu menutup kelengkapan record aturan baru (system prompt + rantai parent) — alokasikan waktu untuk itu di paket keputusan; jangan mengasumsikan bundle semudah v2.1.
3. Lanjutkan pemantauan `can_submit` + garis saring lewat watch yang ada; laporkan hanya bila status berubah.

## STATUS AKHIR
**HOLD — menunggu persetujuan submit terpisah dari Tommy**, apa pun hasil tes di atas. Tidak ada submit yang dilakukan atau disiapkan untuk dikirim malam ini.
