# AUDIT FINAL — Token Radar v2.1 vs v2.2
Tanggal audit: 29 Nov 2026, 21:02–21:05 WIB. Mandat: arahan Tommy 29 Nov 2026 (HOLD; lokal & read-only; tanpa submission/kuota/wallet/transaksi).
Laporan sumber: AUDIT-A-C-V21.md, AUDIT-B-V22.md, BLIND-TEST-TAMBAHAN.md (folder yang sama).

## FACT

### A. v2.1 (entry aktif, submission 01a1e8b6-4451-7366-9960-89a636c023ab, commit 1a6e00b)
- Garis screening final (interval-low terbaik ke-40): 94,5810% — pull segar API make.fun 29 Nov 21:03 WIB (HTTP 200, kredensial akun sendiri, metode sama dengan entry-watch), identik dengan snapshot 29 Nov 19:13 WIB. Dipegang bersama peringkat #37–#43 (rate 95,8843%). VERIFIED.
- v2.1: rate 94,8037%, 20-0-0, SE 0,9076, interval 90% [93,3107 ; 96,2967], updated_at tetap 17 Nov 09:03:47 UTC, rank #356/22.735 per 21:03 WIB. VERIFIED (RAW-DATA.json + pull segar).
- Uji screening resmi memakai interval HIGH: high v2.1 = +1,7157 pt DI ATAS garis → lolos pada snapshot ini. Interval bawah −1,2703 pt di bawah garis (bukan kriteria uji). Garis naik 94,00 (18 Nov) → 94,5810 (29 Nov) dalam 11 hari; garis final dihitung ulang saat deadline → gerakan ke depan UNKNOWN.
- Judge reasons (RAW-DATA.json, scores[0].judge.heat.matches[].calls[].reason): 20 match, 40 call, 40/40 verdict entry, margin 3×21 / 4×18 / 5×1, model z-ai/glm-5.3-flash, invalid 0. Penentu hampir selalu kriteria 2 (value model); kriteria 3 selalu menang; kriteria 4 satu-satunya kelemahan (2/40 call lawan r3 diakui "a hair better as a page"); kriteria 5 tidak pernah dinilai (0/40). VERIFIED.
- Kelengkapan reason: 39/40 tepat 600 karakter dan terpotong mid-word; 1 lengkap (555 char, match 18 call 1 vs r3). Isi ekor 39 reason = UNKNOWN permanen dari data yang dipegang.

### B. v2.2 (scratch, commit 16bf39e, tidak pernah disubmit)
- Kit check (kit-fresh-2026-11-18, terbaru di workspace): tanpa transkrip 5 PASS / 1 FAIL — satu-satunya transcripts_present, item at-submission, semua check repo PASS. Dengan 3 sesi asli (mode direktori lepas): 12 PASS / 2 FAIL, kedua FAIL artefak mode lepas (thinking_priced tanpa usage melekat; transcripts_run_record tanpa manifest), bukan cacat kandidat. VERIFIED (log kit check di folder audit).
- 9 transcript checks dari file sesi asli: present PASS; recorded PASS; handed_over TIDAK ADA (0 kemunculan field di 3 file sesi) → kelayakan hadiah aman dari sisi ini; wellformed PASS (828 pesan); in_window PASS (593 timestamp, semua 17 Nov); committed UNVERIFIED (skip by design, menunggu tanda tangan submit); reproduces PASS 59,4% (586/986 authored, 0 pasted); turns PASS (234); revised PASS; priced — FAIL di mode lepas, tetapi muse.db memuat 1 baris usage per sesi termasuk sesi v2.2 (in 4.438.724 / out 45.203) → dapat dipenuhi saat bundle via ekspor usage segar; fresh = CATATAN bukan penolakan (532/586 = 90,7% ter-anchor; sesi v2.2 tidak pernah menampilkan baris anchor penuh). VERIFIED kecuali committed.
- Privacy residue: sesi v2.2 bersih (hanya kimo@heyiya.ai ×3; HP/API-key 0). Residu berat di sesi v2.1-B ("Tommy" 322×, "Tommy Patrick" 6×, @simamora188 22×, 17 alamat ETH). Kit menghapus email/path/kredensial otomatis; nama lengkap wajib --redact manual; "Tommy" tidak ada di kode entri → redaksi aman. VERIFIED.
- BLOCKER bundle TERVERIFIKASI ULANG: tidak ada file sesi yang membawa system prompt harness; rantai induk tak utuh (sesi v2.2 mulai seq 5235; sesi v2.1-B memuat compaction_checkpoint). Bundle lengkap yang sah BELUM bisa ditulis dari file yang ada; menutupnya = pekerjaan produksi saat submit.
- Reproduksi 2x byte-for-byte: board.json SHA-256 23424ac4a70cc23b91722f5a1ea57408467f64ae10df1054e4234a7bc8ad7fd4 (kedua run); dossier.json SHA-256 e7c915adaa52e4abb6072a119b9d2a69c73790b5806053456759fb4b128cd6fc (kedua run, 1.392.887 byte < cap 1,5 MiB); diff -rq seluruh output byte-identik. Input snapshot kit SHA 42a71213…, Node v24.22.1. VERIFIED.

### C. Resolusi perbedaan data
- JUDGE-FEEDBACK.md §2/§5 TERBUKTI SALAH: reason per match ADA di objek submission dan RULES.txt "What is public" (baris 97–98) menyatakan reason memang publik (maks 600 char). Kesalahan lama: generalisasi dari endpoint hindsight yang kosong.
- Peer traded = 125 VERIFIED (dihitung dari snapshot kit: 758 protokol → 144 mcap non-null → 128 positif → 125 lolos hygiene tradedSet(), 00-model.js baris 141–147). "1,225" hanya di 1/40 call (match 2 vs 4-strong), mustahil (>758) → kesalahan teks judge sendiri.
- Kecocokan paket: 12/15 item COCOK persis. Interval atas presisi penuh 96,2967% (paket menulis 96,3000% = pembulatan API 0,963; selisih 0,0033 pt). Interval 95% [91,68; 97,93] di JUDGE-FEEDBACK §1 tidak dapat diturunkan dari SE tercatat → REPORTED.
- Angka "93,7520%" tetap UNKNOWN (penandaan paket benar).

### Blind test tambahan (29 Nov 21:02 WIB, reviewer independen baru, 2 call dua urutan)
- v2.2 menang 0,80 – 0,20 (margin 3 dan 3). Ini blind test lokal ketiga yang independen dengan skor identik (ronde 2, ronde 3, tambahan).
- Pembeda penentu: kejujuran kalibrasi interval (cakupan terukur B 81% memenuhi klaim 80%; A 78% melawan klaimnya sendiri), disclosure aturan small-family (tanda * + "none" vs label "fitted, shrunk: 1x" untuk family 1 comp), scatter terlihat di screenshot detail B dan tidak di A. Nilai titik & ranking identik.
- Blind test lokal BUKAN bukti keunggulan di server.

## ANALYSIS
- Risiko screening v2.1: LOLOS hari ini dengan margin high +1,7157 pt, tetapi garis naik ±0,58 pt dalam 11 hari dan dihitung ulang saat deadline 14 Des. Bila garis melewati 96,2967, v2.1 terscreen-out: tanpa game final, tanpa bayaran. Laju kenaikan ke depan tidak dapat diukur andal → risiko nyata, besarnya UNKNOWN.
- Kualitas v2.2: perbaikannya kejujuran kalibrasi + disclosure + keterlihatan bukti — menyentuh kriteria 2 dan 4, persis dua titik yang muncul di reasons server v2.1 (kriteria 4 = satu-satunya kelemahan tercatat). Mesin model dan nilai titik identik; tidak ada dasar mengklaim lompatan rate di server.
- Risiko Force_Last (dominan): submission v2.2 seketika menggantikan v2.1 sebagai entry final. Bila produksi bundle gagal di jendela submit (blocker system prompt + rantai induk) atau gate menolak, posisi v2.1 hangus. Risiko ini lebih besar dari delta kualitas yang terbukti.
- Risiko eksekusi v2.2 terkonsentrasi di produksi bundle, bukan di kode/transkrip: semua check substansi lolos dari bukti log; dua item (usage export segar, redaksi nama) prosedural dan terencana; satu item (bundle lengkap yang sah) belum terbukti bisa diproduksi sama sekali.

## RECOMMENDATION
HOLD — sesuai keputusan Tommy. Tidak ada tindakan sekarang.
Syarat berurutan bila Tommy nanti membuka keputusan submit (keputusan selambatnya 12 Des 17:00 WIB — usulan batas internal, belum diratifikasi):
1. Buktikan dulu bundle lengkap yang sah bisa diproduksi (system prompt + rantai induk + ekspor usage segar + daftar --redact) dalam dry-run TANPA submit; bila tidak bisa, v2.2 gugur dengan sendirinya.
2. Pull ulang garis screening mendekati deadline; bila high v2.1 sudah di bawah garis, kalkulus berubah (v2.1 memang akan terscreen-out → risiko Force_Last turun).
3. Submit hanya dengan persetujuan spesifik Tommy atas kandidat dan isi laporan final.
