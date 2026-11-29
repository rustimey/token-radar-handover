# TOKEN RADAR — PAKET VERIFIKASI UNTUK CHATGPT
## 00-INDEX.md — Evidence Completeness & Decision Audit

Disiapkan: Muse Utama (Kimo), Minggu 29 November 2026, 21:15–21:30 WIB (Asia/Jakarta)
Atas arahan: Tommy — "Permintaan Data Lengkap untuk Verifikasi ChatGPT: Token Radar | Evidence Completeness & Decision Audit"
Kompetisi: `token-radar-01` (make.fun) — entry aktif v2.1 "Launch Radar", submission `01a1e8b6-4451-7366-9960-89a636c023ab`; kandidat v2.2 (commit scratch `16bf39e`, TIDAK PERNAH disubmit).

### Batas pekerjaan paket ini
Seluruh pekerjaan bersifat read-only dan lokal. Tidak ada submission, replacement, pemakaian kuota untuk submit, transaksi, atau perubahan pada repository/entry aktif. Satu-satunya aksi eksternal: GET API read-only dengan kredensial akun sendiri untuk snapshot data terbaru (Bagian 01). Tidak ada transcript yang dibuat, direkonstruksi, atau diubah. ChatGPT BELUM memverifikasi file apa pun dalam paket ini — paket ini baru tersedia untuk diperiksa.

### Konvensi status akses
- **TERSEDIA** — file ada di paket ini, salinan byte-identik dengan sumbernya (salinan terverifikasi `cmp` bersih kecuali dinyatakan lain).
- **MISSING** — data yang diminta tidak ada / tidak pernah dibuat.
- **RESTRICTED** — ada tetapi tidak dapat dibagikan (privasi / aturan LAB); alasan dinyatakan.
- **REPORTED — NOT INDEPENDENTLY VERIFIED** — hanya ada sebagai laporan internal; belum diverifikasi ulang dari sumber mentah.
- **REPRODUCED** — dihitung/dihasilkan ulang dari data mentah pada saat paket ini dibangun (29 Nov 2026 malam).

### Cara membaca tanggal
"Tanggal pembaruan" = tanggal isi data dibuat/diambil, bukan tanggal penyalinan ke paket ini (semua penyalinan: 29 Nov 2026 malam).

---

## 01-COMPETITION-DATA/ — data kompetisi terbaru (satu timestamp: pull 29 Nov 2026 21:22:08 WIB)

| File | Format | Tanggal | Sumber | Deskripsi | Status |
|---|---|---|---|---|---|
| competition-latest.json | JSON (88.953.755 B) | 29 Nov 2026 21:22 WIB | GET API make.fun, 4 endpoint, semua HTTP 200 | Respons mentah tidak diedit: objek kompetisi + quota + submission v2.1 + 22.747 baris leaderboard. submissionCount 40.008; ranked 22.741; valid=1 22.253 | TERSEDIA |
| competition-latest-META.md | MD (1.800 B) | 29 Nov 2026 | Catatan pull | Timestamp WIB+UTC, endpoint persis, status HTTP, angka kunci satu timestamp | TERSEDIA |
| quota-and-can-submit.md | MD (6.167 B) | 29 Nov 2026 | Pull segar + 41 snapshot watch 19–29 Nov | can_submit TERBARU = true (entries_made 3, kept 2, hard left 38, day left 5); riwayat per timestamp; transisi false→true pertama 21 Nov 16:01 WIB; titik 18 Nov false dilabeli REPORTED | TERSEDIA (campuran VERIFIED + REPORTED berlabel) |
| screening-calculation.md | MD (11.358 B) | 29 Nov 2026 | RULES.txt + file mentah historis | Perhitungan screening resmi (lolos bila interval HIGH mencapai low ke-40). Pull 21:22: garis 94,5810%; high v2.1 96,2967%; selisih +1,7157 pt → lolos pada snapshot ini. Pergerakan garis dihitung ulang dari file mentah: 94,0016% (19 Nov) → puncak 94,6401% (22–23 Nov) → 94,5810% (29 Nov), non-monoton | TERSEDIA (REPRODUCED; baris 18 Nov REPORTED) |

Angka v2.1 pada pull 21:22 WIB: rank #356 (prize_rank 352), rate 94,8037%, interval [93,3107 ; 96,2967], 20-0-0, provisional, updated_at tetap 17 Nov 09:03:47 UTC.

## 02-LEADERBOARD-SNAPSHOTS/ — seluruh snapshot historis mentah

148 file snapshot disalin dengan nama asli, tidak diedit (total paket 3,6 GB — sebagian besar folder ini; duplikasi antar seri watch memang ada karena tiap run menyimpan leaderboard full-field).

| Kelompok file | Format | Rentang tanggal | Sumber | Deskripsi | Status |
|---|---|---|---|---|---|
| token-radar-quota-watch-*.json (seri ringkasan + -lb + -comp) | JSON | 19–29 Nov 2026 | Cron quota-watch (pull API berkala) | Snapshot kuota + leaderboard + kompetisi per run | TERSEDIA |
| token-radar-lb-20261119-2201.json; token-radar-lb-20261120-0401.json | JSON | 19–20 Nov 2026 | Pull manual awal | Leaderboard full-field dua titik awal | TERSEDIA |
| token-radar-status-2026-11-29-1851.json | JSON | 29 Nov 2026 18:51 WIB | Pull status (= sumber RAW-DATA paket handover) | Status lengkap v2.1 termasuk objek judge | TERSEDIA |
| entry-watch/<run>/ (27 run: lb + sub + comp per run) + entry-watch/root/ | JSON | 23–29 Nov 2026 | Cron entry-watch 6-jaman | Leaderboard + submission + kompetisi per run | TERSEDIA |
| entry-watch-log.md | MD (163.395 B) | 23–29 Nov 2026 | Log cron entry-watch | Catatan rank per run | TERSEDIA |
| lb-token-radar-01-2026-11-29-2122-fresh-pull.json | JSON (73.514.025 B) | 29 Nov 2026 21:22 WIB | Pull segar paket ini | Arsip leaderboard mentah pull terbaru | TERSEDIA |
| rank-history.csv | CSV (10.558 B) | 19 Nov 10:01 → 29 Nov 21:22 WIB | Diturunkan dari file-file di atas | 62 titik data (timestamp, rank, field size, rate, interval) — tiap baris menyebut file sumbernya; titik tanpa file mentah tidak dikarang | TERSEDIA (REPRODUCED) |

## 03-JUDGE-RAW-DATA/ — data judge dan penilaian v2.1

| File | Format | Tanggal | Sumber | Deskripsi | Status |
|---|---|---|---|---|---|
| judge-raw-full.json | JSON (39.632 B) | data per 17 Nov 2026 (grading); diambil 29 Nov | RAW-DATA.json / status pull | Objek `scores[0].judge` utuh tanpa perubahan (heat sha256 6efac00d…): 20 match, 40 call, model z-ai/glm-5.3-flash | TERSEDIA |
| judge-calls.csv | CSV (27.814 B) | 29 Nov 2026 | Ekstraksi judge-raw-full.json | Ke-40 call: match, stage, round, lawan, verdict, margin, model, jumlah karakter reason, flag lengkap/terpotong. **39 terpotong (tepat 600 char), 1 lengkap (match 18 call 1, 555 char).** Reason apa adanya — tidak ada rekonstruksi | TERSEDIA (REPRODUCED) |
| judge-method-and-provenance.md | MD (3.409 B) | 29 Nov 2026 | RULES.txt + RAW-DATA | Metode agregasi (call = 0,5 + 0,1×margin; game = rerata 2 call; rating Bradley–Terry; interval 90%); asal data = ekspor privat akun sendiri via API/kit (BUKAN API publik; reason memang publik maks 600 char per RULES "What is public"); pemisahan tegas data tercatat vs interpretasi internal (analisis per kriteria dirujuk ke audit, tidak disalin sebagai fakta judge) | TERSEDIA |

Catatan asal: angka "1.225 traded protocols" muncul di teks reason 1 call (match 2) — mustahil (total snapshot 758); angka terverifikasi dari source + snapshot = 125 (lihat 04/model-stages-and-parameters.md). Ekor 39 reason yang terpotong = **MISSING** permanen dari data yang dipegang (server memotong pada 600 char).

## 04-V21-SOURCE-AND-OUTPUT/ — pemeriksaan model v2.1 (commit `1a6e00b`)

| File | Format | Tanggal | Sumber | Deskripsi | Status |
|---|---|---|---|---|---|
| source/main.ts | TS (3.781 B) | 17 Nov 2026 | Repo v2.1 | Entry point harness | TERSEDIA |
| source/dashboard/00-model.js | JS (23.724 B) | 17 Nov 2026 | Repo v2.1 | Model valuasi lengkap: fit regresi log10(mcap), tradedSet(), shrinkage keluarga, crossValidate 5-fold, kalibrasi band, farm cost + position sizing | TERSEDIA |
| source/dashboard/app.js; app.css; index.html | JS/CSS/HTML | 17 Nov 2026 | Repo v2.1 | Lapisan halaman/dashboard | TERSEDIA |
| source/vendor/makefun-board.ts | TS (19.788 B) | 17 Nov 2026 | Repo v2.1 | Pembentuk dossier (board.json + dossier.json) | TERSEDIA |
| source/screenshots/ (3 file) | PNG | 17 Nov 2026 | Repo v2.1 | Tangkapan halaman yang dinilai judge | TERSEDIA |
| run1/ + run2/ (board.json 264.660 B; dossier.json 1.450.170 B; data.js; dashboard/; screenshots/) | JSON/JS/PNG | 29 Nov 2026 (REPRODUCED) | Reproduksi lokal 2×, Node v24.22.1, input snapshot kit tersegel | Output utuh dua run; diff -rq identik | TERSEDIA (REPRODUCED) |
| reproduction-v21.md | MD (2.705 B) | 29 Nov 2026 | Catatan reproduksi | **dossier.json reproduksi SHA-256 `e5abae25…` = PERSIS artefak server (artifact_bytes 1.450.170)** — reproduksi lokal byte-identik dengan yang dinilai server 17 Nov. board SHA `09c122d5…`. Catatan: Node lokal v24 ≠ Node 22 harness — untuk v2.1 terbukti tidak berpengaruh | TERSEDIA |
| model-stages-and-parameters.md | MD (6.632 B) | 29 Nov 2026 | Source + snapshot + board reproduksi | Tahap peer dihitung ulang dari snapshot: 758 → 144 (mcap non-null) → 128 (positif) → **125** (3 gugur rasio TVL/mcap, 0 gugur TVL); penjelasan 125 vs 1.225; fold deterministik slug-hash; argumen no-leakage; proof board (medianErr ×3,6548; coverage tercetak 0,784; band 1,91 dex); rumus + semua parameter; batasan model | TERSEDIA (REPRODUCED) |

Snapshot input reproduksi: file snapshot kit tersegel (SHA-256 `42a71213…`) — file mentahnya sendiri = **RESTRICTED** (data house tersegel di /input saat grading; yang dibagikan adalah hash + hasil hitungan tahap seleksi di atas).

## 05-V22-SOURCE-AND-OUTPUT/ — pemeriksaan v2.2 (commit scratch `16bf39e`)

| File | Format | Tanggal | Sumber | Deskripsi | Status |
|---|---|---|---|---|---|
| source/ (pohon v2.2 utuh) | TS/JS/CSS/HTML/PNG | 18 Nov 2026 | Repo scratch v2.2 | Source lengkap kandidat | TERSEDIA |
| diff-v21-to-v22.patch | PATCH (25.121 B, 284 baris) | 29 Nov 2026 (REPRODUCED) | diff antar kedua repo | Diff lengkap: 6 file berubah (00-model.js, app.js, app.css, 3 screenshot biner) | TERSEDIA |
| changed-files.md | MD (2.634 B) | 29 Nov 2026 | Git + arsip v2.2 | Commit hash kedua versi + daftar file berubah + ringkasan per file (BAND_CAL 1,07; scatter ke lipatan screenshot; aturan no-shift keluarga kecil n<4 + tanda `*`) | TERSEDIA |
| run1/ + run2/ (board.json 264.687 B; dossier.json 1.392.887 B; data.js) | JSON/JS | 29 Nov 2026 | Output Audit B dipakai ulang; hash dihitung ulang malam ini dan cocok | board SHA `23424ac4…`; dossier SHA `e7c915ad…` | TERSEDIA (REPRODUCED — hash terverifikasi ulang) |
| reproduction-v22.md | MD (2.234 B) | 29 Nov 2026 | Catatan reproduksi | Metode + hash kedua run (byte-identik) | TERSEDIA |
| comparison-proof.md | MD (3.053 B) | 29 Nov 2026 | Dihitung dari board.json kedua versi hasil reproduksi malam ini | **Harga titik identik 204/204; ranking identik 204/204; coverage 0,784 → 0,808 (kini REPRODUCED, bukan lagi REPORTED); lebar band CV 1,9098 → 2,0435 dex; lebar band per baris (median) 1,8491 → 1,9786 dex; medianErr/within2/baseline identik antar versi** | TERSEDIA (REPRODUCED) |

## 06-EXPERIMENTS-AND-BLIND-TESTS/

| File | Format | Tanggal | Sumber | Deskripsi | Status |
|---|---|---|---|---|---|
| EXPERIMENT-RESULTS.csv | CSV (5.010 B) | 17–18 Nov 2026 | Paket handover | Seluruh eksperimen model (tuning vs held-out) | TERSEDIA |
| BLIND-TEST-TAMBAHAN.md | MD (10.062 B) | 29 Nov 2026 | Audit 29 Nov | Blind test ke-3: reviewer independen baru, 2 call dua urutan presentasi, v2.2 menang 0,80–0,20 (margin 3 dan 3), kriteria penentu tercatat | TERSEDIA |
| blind-tests-compilation.md | MD (5.981 B) | 29 Nov 2026 | Dokumen DECISION/arsip + blind tambahan | Kompilasi 3 blind test lokal (17, 18, 29 Nov) — semuanya v2.2 0,80–0,20, penentu kriteria 2. **Keterbatasan dicatat apa adanya: pemetaan label A/B per panggilan Test 1–2 tidak terlampir di dokumen sumber (kunci tersegel saat itu) dan margin numerik per panggilan Test 2 tidak tercatat → bagian itu REPORTED.** Semua test lokal — bukan bukti hasil server | TERSEDIA (campuran VERIFIED + REPORTED berlabel) |

## 07-TRANSCRIPT-GATE/ — transcript dan kelayakan hadiah (pemeriksaan paling ketat)

| File | Format | Tanggal | Sumber | Deskripsi | Status |
|---|---|---|---|---|---|
| transcript-gate-evidence.md | MD (10.708 B) | 29 Nov 2026 | Audit B segar atas file sesi asli + log kit check | Ke-10 check satu per satu (present, recorded, wellformed, in_window, committed, reproduces 59,4% = 586/986, turns, priced, revised, fresh) + daftar 3 sesi asli & rantai induknya (TAK UTUH: sesi v2.2 mulai seq 5235; v2.1-B memuat compaction_checkpoint) + bukti system prompt TIDAK ADA di file sesi mana pun + hasil privacy residue + daftar redaksi wajib + bagian yang tidak dapat dipulihkan secara sah | TERSEDIA |
| usage-evidence.txt | TXT (2.029 B) | 29 Nov 2026 | Query SELECT read-only muse.db dijalankan saat paket dibangun | SQL + output mentah: tepat 1 baris usage per sesi; sesi v2.2 in 4.438.724 / out 45.203 token | TERSEDIA (REPRODUCED) |
| AUDIT-B-V22.md | MD (11.569 B) | 29 Nov 2026 | Folder audit 2026-11-29 | Laporan audit transcript + reproduksi v2.2 lengkap | TERSEDIA |
| RESTRICTED.md | MD (1.709 B) | 29 Nov 2026 | Pernyataan pembatasan | File sesi transcript mentah = **RESTRICTED** (residu privat: nama lengkap, handle, alamat — terutama sesi v2.1-B; + aturan LAB). Yang tersedia adalah bukti turunan di dua file di atas | RESTRICTED (dijelaskan) |
| File sesi transcript mentah (3 sesi) | JSONL | 17 Nov 2026 | Penyimpanan sesi Muse | Tidak disalin ke paket ini | **RESTRICTED** |
| Bundle transcript v2.2 yang valid & lengkap | — | — | — | Belum pernah diproduksi; dari file sesi yang ada (tanpa system prompt, rantai induk tak utuh) bundle lengkap yang sah **tidak dapat ditulis** — ini blocker utama v2.2 | **MISSING** |

## 08-OFFICIAL-RULES/ — aturan resmi dan risiko

| File | Format | Tanggal | Sumber | Deskripsi | Status |
|---|---|---|---|---|---|
| RULES.txt | TXT (76.819 B) | per kit kompetisi | Salinan paket handover | Aturan lengkap TERMASUK bagian 7 (payout curve baris 316, escrow 330, claims 361, harness 393). SHA-256 `969cd1ed21d2d72cbe862ec4d5b5664337c0c5fc01d610efd64d06c1c5bcb46d` | TERSEDIA |
| RULES-kit-fresh-2026-11-18.txt | TXT (91.340 B) | 18 Nov 2026 | Kit workspace terbaru (kit-fresh-2026-11-18) | **BERBEDA dari RULES.txt paket (73 baris diff)** — lebih panjang & lebih ketat: lima field deklarasi bundle wajib; bundle tidak ditulis sampai `--system-prompt` diberikan; entry diterima sejak 18 Nov 12:00 UTC tanpa system prompt DITOLAK; checks yang berlaku = checks saat entry diperiksa. SHA-256 `75c3873a00fd36cb95ed092dcdc8a2cfee59c122c21690fc834b3c979f47dbbc`. Perbedaan TIDAK diselaraskan — dicatat sebagai kontradiksi #6 (folder 10) | TERSEDIA |
| competition.yaml | YAML (62.929 B) | per kit kompetisi | Salinan paket handover | Definisi kompetisi lengkap. SHA-256 `86f07ff7bdbc8699f3afae270c3b4401a198395ec83db05e4109f4616165e188`. Kedua salinan (paket & kit) byte-identik | TERSEDIA |
| checksums.md | MD (3.861 B) | 29 Nov 2026 | Dihitung saat paket dibangun | Hash + ukuran + sumber + versi kit (harness@6cd2f710…) + tanggal pemeriksaan terakhir + hasil perbandingan kedua salinan | TERSEDIA (REPRODUCED) |
| official-checks-register.md | MD (6.127 B) | 29 Nov 2026 | Log kit check + status server | 12 pemeriksaan resmi yang pernah dilakukan + hasil; yang gagal terklasifikasi (artefak loose-mode / at-submission); yang skip by design (thinking_committed); 6 yang BELUM pernah dilakukan — termasuk transcript gate server untuk v2.2 dan produksi bundle v2.2 | TERSEDIA |
| force-last-and-risks.md | MD (7.672 B) | 29 Nov 2026 | competition.yaml + RULES.txt | Penjelasan Force_Last (submission_rule; entri terakhir yang menghitung) + 4 konsekuensi mekanis + 9 kelompok risiko (screening bergerak, transcript gate, bundle, handed_over, diskualifikasi, kuota, review finalis) | TERSEDIA |

## 09-EXECUTION-LOGS/

| File | Format | Tanggal | Sumber | Deskripsi | Status |
|---|---|---|---|---|---|
| EXECUTION-LOGS.txt | TXT (3.280 B) | 17–18 Nov 2026 | Paket handover | Jejak eksekusi pembangunan v2.1/v2.2 | TERSEDIA |
| kit-check-no-transcripts-2026-11-29.txt | TXT (10.100 B) | 29 Nov 2026 | Kit check segar | 5 PASS / 1 FAIL (transcripts_present — item at-submission) | TERSEDIA |
| kit-check-with-loose-sessions-2026-11-29.txt | TXT (8.152 B) | 29 Nov 2026 | Kit check segar | 12 PASS / 2 FAIL (keduanya artefak mode loose) | TERSEDIA |
| kit-check-transcripts-dir-2026-11-29.txt | TXT (12.664 B) | 29 Nov 2026 | Kit check segar | Log mode direktori transcript | TERSEDIA |
| AUDIT-FINAL-V21-VS-V22.md | MD (7.229 B) | 29 Nov 2026 | Folder audit 2026-11-29 | Audit final v2.1 vs v2.2 (fakta, angka, rekomendasi HOLD) | TERSEDIA |

## 10-OPEN-ISSUES/

| File | Format | Tanggal | Sumber | Deskripsi | Status |
|---|---|---|---|---|---|
| OPEN-ISSUES.md | MD (2.550 B) | 29 Nov 2026 | Paket handover | Isu terbuka resmi paket | TERSEDIA |
| OPEN-HYPOTHESES.md | MD (4.908 B) | 29 Nov 2026 | Paket handover | Hipotesis yang belum teruji | TERSEDIA |
| contradictions-and-unverified.md | MD (3.420 B) | 29 Nov 2026 | Indeks review Muse 1 Bagian 4+5 + temuan paket ini | Klaim REPORTED/UNKNOWN + **6 kontradiksi dipertahankan apa adanya**: (1) JUDGE-FEEDBACK §2 salah vs RAW-DATA; (2) 96,3000 vs 96,2967; (3) EXECUTION-LOGS/OPEN-ISSUES vs DECISION + Audit B soal kit check v2.2; (4) teks judge "1.225" vs 125 terverifikasi; (5) rank campuran dua akun HUB-056 vs angka resmi; (6) **BARU: RULES.txt paket vs RULES.txt kit berbeda (73 baris)** | TERSEDIA |

---

## Ringkasan kelengkapan terhadap permintaan (Bagian A–F arahan Tommy)

- A. Data kompetisi terbaru: LENGKAP — satu pull bertimestamp (21:22 WIB), mentah + meta + perhitungan screening + riwayat garis dari file mentah + bukti can_submit/kuota per timestamp.
- B. Data judge: LENGKAP — 20 match / 40 call mentah + CSV berflag; ekor 39 reason terpotong = MISSING permanen (server memotong 600 char), dinyatakan, tidak direkonstruksi.
- C. Model v2.1: LENGKAP — source utuh + tahap peer terhitung ulang + fold + no-leakage + proof dari reproduksi yang byte-identik dengan artefak server. Snapshot input mentah = RESTRICTED (hash tersedia).
- D. v2.2: LENGKAP — diff utuh, source kedua versi, output + SHA-256 kedua versi, kit check lengkap, blind test per panggilan sejauh tercatat (label/margin Test 1–2 sebagian REPORTED), coverage & lebar interval & identitas harga/ranking kini REPRODUCED.
- E. Transcript gate: bukti turunan LENGKAP untuk ke-10 check; sesi mentah RESTRICTED; bundle v2.2 yang sah MISSING (blocker terdokumentasi).
- F. Aturan & risiko: RULES.txt utuh termasuk bagian 7 + competition.yaml utuh + SHA-256 + register pemeriksaan + Force_Last + daftar risiko. Ditemukan dan didokumentasikan: dua salinan RULES.txt berbeda — versi kit lebih ketat.

## Yang harus diputuskan Tommy (bukan bagian paket)
Paket ini lokal (3,6 GB, 228 file). Penyerahan ke ChatGPT memerlukan pilihan jalur (teks per bagian seperti paket sebelumnya / tautan / cara lain) — Muse Utama tidak mengklaim ChatGPT telah menerima atau memverifikasi apa pun sebelum jalur itu dipilih dan benar-benar berjalan.
