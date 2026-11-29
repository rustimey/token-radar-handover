# AUDIT A + C — TOKEN RADAR v2.1 "Launch Radar"

- Tanggal audit: 29 Nov 2026, ±21:03 WIB (pull segar API 14:03 UTC).
- Ruang lingkup: Bagian A (audit v2.1) + Bagian C (resolusi perbedaan data) dari Arahan Tommy 29 Nov 2026. Bagian B (v2.2) dikerjakan terpisah.
- Batas: lokal & read-only. TIDAK ada submission, perubahan entry, pemakaian kuota, signature, atau transaksi. Repo `~/workspace/makefun/token-radar-v2/` TIDAK diubah (HEAD tetap `1a6e00b`, working tree bersih — VERIFIED via `git log`/`git status` saat audit).
- Konvensi label: **VERIFIED** = dibuktikan langsung dari file/API saat audit; **REPORTED** = tercatat di dokumen/snapshot tanpa pull ulang saat audit; **UNKNOWN** = tidak dapat diverifikasi dari sumber yang tersedia.

---

# BAGIAN A — AUDIT v2.1

Entry: submission `01a1e8b6-4451-7366-9960-89a636c023ab`, akun @tommypattrik, commit `1a6e00b9cd6f319069c52875586b2dce509858c0`.

## A1. Garis screening FINAL terbaru + interval v2.1 terhadap garis

### Definisi garis (VERIFIED — teks kit)
- File: `~/workspace/makefun/token-radar-handover/github/RULES.txt`, bagian **Heats** (±baris 69): *"After the deadline every final entry is screened on the dev ladder rating it earned. The line sits at place 40: the larger of 4 times the last paid place and 32, among the rated entries' interval lows. **An entry whose interval's high reaches the 40th-best low goes on** … A rated entry whose interval's high falls short of the line is screened out: it plays no final game and is never paid."*
- Jadi uji lolosnya memakai **interval HIGH** entry terhadap **interval-low terbaik ke-40** di antara entry rated — BUKAN interval bawah entry. Keduanya dihitung di bawah.

### Angka garis — dua snapshot (keduanya dihitung dari data mentah, bukan disalin dari log)

| Snapshot | Sumber | Garis (low ke-40) | Rank v2.1 | Field rated |
|---|---|---|---|---|
| 29 Nov 19:13 WIB | `~/workspace/goals/make-fun-bounty-entries/hidden_files/entry-watch/2026-11-29-1913/lb-token-radar-01.json` (GET `/api/competitions/token-radar-01/leaderboard`, entry-watch run 27) | **94,5810%** | #355 / 22.688 baris | 22.196 rated |
| **29 Nov 21:03 WIB (SEGAR)** | GET `https://make.fun/api/competitions/token-radar-01/leaderboard` + GET `/api/submissions/01a1e8b6…` ditarik ulang saat audit ini (HTTP 200; metode sama dengan `entry-watch/fetch-run.py`, kredensial dari `~/.makefun/credentials`, nilai kunci tidak dicatat) | **94,5810%** | **#356 / 22.735 baris** (prize_rank 352) | 22.239 rated |

- VERIFIED: garis identik di kedua snapshot (94,5810%). Nilai low 94,5810% dipegang bersama oleh 7 entry peringkat #37–#43 (rate sama 95,8843%; peringkat #40 = @sprydd, submission `01a1db31-4863-743f-ae6b-0a173d6c3b78`), jadi garis tidak sensitif terhadap pilihan di dalam kelompok seri itu.
- VERIFIED: angka v2.1 pada pull segar TIDAK BERUBAH dari snapshot 18:51 WIB — status `finished`, `updated_at` tetap `2026-11-17T09:03:47.048Z`, win_rate_micro 948037, SE 9076, low 933107, high 962967, 20-0-0, finalist false, provisional true. Rank turun #355 → #356 murni karena field tumbuh (+47 baris dalam ±2 jam).

### Perhitungan selisih (VERIFIED — aritmetika dari micro values mentah)
- v2.1: rate **94,8037%**, interval 90% **[93,3107% ; 96,2967%]** (low_micro 933107, high_micro 962967; konsisten dengan rate ± 1,6449 × SE 0,9076 pt).
- Interval BAWAH v2.1 vs garis: 93,3107 − 94,5810 = **−1,2703 pt** (bawah v2.1 berada 1,2703 pt DI BAWAH garis).
- Interval HIGH v2.1 vs garis (uji resmi kit): 96,2967 − 94,5810 = **+1,7157 pt** (high v2.1 MELAMPAUI garis).
- Rate titik vs garis: 94,8037 − 94,5810 = **+0,2227 pt**.

### Kesimpulan A1 (berbasis bukti, tanpa ekstrapolasi)
- Pada snapshot terbaru (29 Nov 21:03 WIB), v2.1 **akan lolos** uji screening sebagaimana dirumuskan kit, karena interval high-nya mencapai garis. Selisih keamanan pada uji resmi = **+1,7157 pt**.
- Risiko yang TIDAK bisa dihilangkan dari data: garis dihitung ulang dari field FINAL pada saat deadline (14 Des 10:00 UTC); field masih tumbuh (±550 submission/hari per catatan paket) dan garis dapat bergerak. Nilai garis pada 18 Nov adalah 94,00% (REPORTED — EXPERIMENT-RESULTS E4), kini 94,5810% (VERIFIED) — garis sudah naik 0,581 pt dalam 11 hari. Arah gerak historisnya naik; besar gerakan sampai deadline = **UNKNOWN**.
- Sebagai konteks (bukan uji screening): jarak rate ke garis hadiah dev saat pull segar — TOP 50 (#50 @billkarxyz 95,8033%): **−0,9996 pt**; TOP 10 (#10 @sudhan 96,2052%): **−1,4015 pt**; TOP 5 (#5 @swift-orca-68-9468 96,5208%): **−1,7171 pt**; #1 @kiencx 96,6767%. Angka ini cocok dengan MASTER-OVERVIEW.md baris 43–44 (REPORTED→terkonfirmasi VERIFIED untuk 19:13; nilai 21:03 identik kecuali rank).

## A2. Analisis SEMUA judge reasons di RAW-DATA

### Sumber & struktur (VERIFIED)
- File: `~/workspace/makefun/token-radar-handover/github/RAW-DATA.json` — md5 `79d339419fb49e39a6243ea17e663e21`, **byte-identik** dengan `~/workspace/makefun/token-radar-status-2026-11-29-1851.json` dan `~/workspace/makefun/token-radar-handover/RAW-DATA.json` (md5 sama, dicek saat audit).
- Path: `scores[0].judge.heat.matches[].calls[]` — heat sha256 `6efac00d76b9d03b3c0ae068bbe311833108dd46f2e11df3f8d5b229b561f8f1`, verdict format `v2`, model judge **`z-ai/glm-5.3-flash`**, `invalid_calls: 0`.
- Isi: **20 match, 40 call** (2 call per match, urutan A/B dibalik — field `first` berselang entry/opponent). Lawan: 4 anchor house (round 0, stage provisional: 1-weak, 3-mid, 4-strong, 2-plain) + 16 match adaptive (round 1–16) melawan rung r2 (8×) dan r3 (8×). TIDAK ada match melawan entry peserta lain — semua lawan adalah dashboard house.

### Hasil agregat (VERIFIED — dihitung dari 40 call)
- Verdict: **40/40 untuk entry** (20-0-0). Margin: **3 pada 21 call, 4 pada 18 call, 5 pada 1 call** (margin 5: match 0 vs 1-weak, call 0). Poin match 16–19 dari maks 20, konsisten dengan rumus kit (0,5 + 0,1 × margin per call).
- Semua reason menyebut model lawan dengan formula tetap yang sama — `implied = TVL × 0.25 × growth × maturity` (disebut dalam **34/40** reason) — konsisten dengan fakta lawan adalah keluarga dashboard house/starter, bukan peserta.

### Pengelompokan per 5 kriteria resmi judge
(Kriteria resmi: RULES.txt bagian **The judge**; penghitungan = penyebutan eksplisit/istilah kunci di 40 reason, dihitung mekanis saat audit.)

1. **Working radar (kriteria 1)** — disebut eksplisit "Criterion 1" di **20/40** reason. Isi berulang: cakupan watchlist lawan 40/40 vs entry yang menjaga watchlist sambil menyaring 138 protokol dengan alasan tertulis; angka "40/40" muncul 19/40, "104/104" 23/40 (konteks lawan), "204" protokol terharga 12/40. Putusan judge pada kriteria ini umumnya seri atau keunggulan tipis entry — BUKAN penentu utama.
2. **Value model (kriteria 2)** — disebut eksplisit "Criterion 2" di **21/40** reason dan menjadi **penentu di hampir semua call**. Bukti yang diulang judge: `fitComps` (24/40), blind-tested/`blind` (38/40), `crossValidate` (19/40), `selectConfig` (15/40), `screenReason` (15/40), `ols` (5/40), statistik bukti ×3,65 median error (15/40), cakupan band 78% (13/40), 33% within-2× (2/40), interval/band per baris (26/40), pemisahan wrapped/staked/bridge yang sudah ber-token (38/40 menyebut screening). Frasa judge yang berulang: nilai lawan "hand-set constants / hardcoded", nilai entry "genuinely derives from the snapshot's own figures".
3. **Farm plans (kriteria 3)** — disebut eksplisit "Criterion 3" di **10/40** reason, dibahas tanpa label di lebih banyak lagi: rencana 42-hari day-by-day (11/40), tabel gas per-chain (10/40), sizing posisi dan net-per-$1.000 dipuji melawan "six generic steps" lawan. Tidak ada satu pun reason yang menilai farm entry lebih buruk dari lawan.
4. **Dashboard as a page (kriteria 4)** — TIDAK pernah disebut sebagai "Criterion 4" (0/40). Hanya **2/40** reason menyentuh page/layout, keduanya mengakui keunggulan tipis LAWAN: match 10 call 0 (vs r3): *"A is a hair better as a page"*; match 18 call 1 (vs r3, reason satu-satunya yang lengkap — lihat A3): *"A edges layout polish and page extras, but not nearly enough."* Ini satu-satunya kelemahan relatif v2.1 yang pernah dinamai judge server.
5. **Looks made (kriteria 5)** — TIDAK pernah disebut (0/40); tidak ada reason yang menilai tampilan/palet entry secara eksplisit, positif maupun negatif.

### Kesimpulan A2
- Kekuatan yang TERBUKTI dari teks judge sendiri: kriteria 2 (model nilai ter-fit + blind test tercetak + screening) — menang telak dan berulang di 40/40 call; kriteria 3 (farm berbiaya, terjadwal) — selalu menang; kriteria 1 — seri/menang tipis.
- Kelemahan yang TERBUKTI: hanya kriteria 4, dan hanya pada 2 call melawan r3, dengan selisih diakui judge sebagai "a hair"/"edges … but not nearly enough". Kriteria 5: tidak ada bukti penilaian sama sekali (UNKNOWN, bukan nilai buruk).
- Batas bukti: semua lawan adalah dashboard house. Reason-reason ini TIDAK membuktikan apa pun tentang duel melawan entry peserta (final dinilai ulang dari nol melawan shortlist). Menyimpulkan keunggulan di final dari data ini = di luar bukti.

## A3. Reason LENGKAP vs TERPOTONG (VERIFIED — panjang karakter dihitung per call)

Aturan kit (RULES.txt, **What is public**, baris 97–98): *"the reason cut at 600 characters"* dan *"Each of the judge's reasons is public: at most 600 characters, it may end mid-sentence at that cut"*.

Hasil hitung atas 40 reason:
- **39 dari 40 reason berpanjang TEPAT 600 karakter** dan berakhir di tengah kata/kalimat (contoh akhir: "…day-by-day 42-d", "…crossVali", "…the sna", "…are st"). → **TERPOTONG (39)**.
- **1 dari 40 berpanjang 555 karakter** dan berakhir dengan kalimat utuh: *"B wins clearly."* → **LENGKAP (1)**: match indeks 18 (adaptive round 15 vs r3), call 1 (first=opponent), verdict entry, margin 3.
- Daftar terpotong: seluruh call kecuali satu di atas — match 0–17 (kedua call) dan match 19 (kedua call), serta match 18 call 0 (600 char, berakhir "…Binance staked ET").
- Konsekuensi faktual: analisis A2 berbasis 39 teks yang terpotong pada 600 char; kelanjutan argumen judge di luar potongan itu TIDAK tersedia di data mana pun yang kami pegang (UNKNOWN isinya). Tidak ada reason yang hilang sama sekali — yang hilang hanya ekor teksnya.

---

# BAGIAN C — RESOLUSI PERBEDAAN DATA

## C1. Mengapa dokumen lama menyatakan judge reasons "tidak diterbitkan" — dokumen itu SALAH

- Klaim lama: `~/workspace/makefun/token-radar-handover/JUDGE-FEEDBACK.md` §2: *"objek skor Token Radar di API tidak memuat alasan per match, tidak memuat identitas lawan, dan tidak memuat margin per match"* dan *"Alasan per match juri server: tidak diterbitkan untuk kompetisi ini"*, dilabeli "VERIFIED ketidakadaannya". §5 mengulanginya.
- Bukti bantahan (VERIFIED saat audit):
  1. Objek submission yang sama yang dikutip §1 dokumen itu sendiri memuat, pada path `scores[0].judge.heat.matches[20].calls[40]`: `reason`, `verdict`, `margin`, `first`, `model`, plus identitas lawan (`opponent.anchor_files`/`rung_files`, `artifact_sha256`) — lihat A2/A3. File: RAW-DATA.json (md5 di atas), ditarik dari GET `/api/submissions/01a1e8b6…`.
  2. RULES.txt (**What is public**, baris 97–98): final kit publik membawa *"every pairing, each call's verdict, margin and reason, the reason cut at 600 characters"* dan *"Each of the judge's reasons is public: at most 600 characters"*. Jadi menurut aturan resmi kompetisi sendiri, reason memang diterbitkan — dokumen lama bertentangan dengan teks kit yang ada di paket yang sama.
  3. Penjelasan asal kesalahan (INFERRED dari isi §2 sendiri): §2 mendasarkan kesimpulan pada endpoint *hindsight* terpisah yang mengembalikan `records: []`, `verdicts: []` ("no verdict yet") — endpoint itu memang kosong, tetapi heat record sudah tertanam di objek submission sejak grade selesai 17 Nov 2026. Kesimpulan "tidak ada di satu endpoint" digeneralisasi keliru menjadi "tidak diterbitkan".
- Status resolusi: **JUDGE-FEEDBACK.md §2 dan §5 dinyatakan SALAH/kedaluwarsa oleh audit ini**; §3 baris "(REPORTED — reviewer buta LOKAL …)" yang menyiratkan tidak ada umpan balik server juga perlu dibaca ulang dengan A2 sebagai sumber utama. Koreksi dokumen = keputusan Tommy (di luar mandat read-only audit ini).

## C2. Klaim jumlah peer: 125 vs "1,225 traded protocols"

- Fakta teks (VERIFIED): frasa "1,225 traded protocols" muncul di **tepat 1 dari 40 call** — match indeks 2 (round 0 vs 4-strong), call 1. Frasa "125 traded protocols" muncul di **25/40** call.
- Verifikasi independen dari snapshot + kode model (VERIFIED, dihitung lokal saat audit):
  - Snapshot: `~/workspace/makefun/token-radar-01-kit/token-radar-01-kit/input/snapshot.json` — 3 salinan kit di workspace (kit asli, kit-fresh 17 Nov, kit-fresh 18 Nov) **byte-identik** (sha256 awalan `42a71213519479f3`, 247.940 byte), `as_of 2026-11-14`, 758 protokol, watchlist 40, floor $50.000.000.
  - Hitungan: mcap_usd non-null = **144**; mcap>0 & tvl>0 = **128**; setelah filter hygiene model = **125**.
  - Kode: `~/workspace/makefun/token-radar-v2/dashboard/00-model.js`, fungsi `tradedSet()` (baris 141–147): menyaring `mcap_usd` non-null/positif, `tvl_usd > 0`, dan rasio mcap/TVL dalam 0,002–500. `fitComps` dilatih pada himpunan ini; board mencetak `traded_used: traded.length`.
  - 125 hasil hitung audit = 125 yang diklaim model dan 25 reason judge. Angka 1.225 **melebihi total seluruh protokol di snapshot (758)**, jadi mustahil sebagai hitungan traded mana pun dari data ini.
- Kesimpulan: **125 = VERIFIED benar. "1,225" = kesalahan teks judge sendiri di dalam 1 call** (kemungkinan "1," terselip), tercatat apa adanya di RAW-DATA; BUKAN angka model kami dan BUKAN dasar untuk mengubah dokumen model. Tidak ada dokumen paket kami yang memakai 1.225 (dicek: tidak ditemukan di MASTER-OVERVIEW/MODEL-ARCHITECTURE).

## C3. Kecocokan angka paket vs data mentah (per item)

| # | Item | Paket | Data mentah (sumber) | Status |
|---|---|---|---|---|
| 1 | Rate dev | 94,8037% (MASTER-OVERVIEW:43; ENTRY-IDENTITY v2.1) | win_rate_micro 948037 (RAW-DATA + pull segar 21:03 WIB) | ✅ COCOK — VERIFIED |
| 2 | Rekor / match | 20-0-0, 20 match | wins 20, draws 0, losses 0, matches 20; heat 20 match/40 call | ✅ COCOK — VERIFIED |
| 3 | Interval 90% bawah | 93,3107% / "93,31" | interval_low_micro 933107 | ✅ COCOK — VERIFIED |
| 4 | Interval 90% atas | 96,3000% / "96,30" | interval_high_micro **962967 = 96,2967%** | ⚠️ SELISIH PEMBULATAN 0,0033 pt — lihat catatan di bawah |
| 5 | SE | ±0,91% / 0,9076 pt | se_micro 9076 | ✅ COCOK — VERIFIED |
| 6 | Interval 95% | [91,68% ; 97,93%] (JUDGE-FEEDBACK §1) | Tidak ada field interval-95 di RAW-DATA mentah; §1 mengutip bentuk API lain (`interval95: [0.9168, 0.9793]`) yang tidak dapat diturunkan dari SE tercatat — lihat catatan di bawah tabel | REPORTED — tidak terverifikasi dari RAW-DATA; jangan dipakai tanpa sumber API aslinya |
| 7 | Rank snapshot | #355 / 22.688 per 29 Nov 19:13 WIB (MASTER-OVERVIEW:43; ENTRY-IDENTITY) | lb 19:13: rank 355 dari 22.688 baris, prize_rank 351 | ✅ COCOK — VERIFIED |
| 8 | Rank terbaru | (paket berhenti di 19:13) | Pull segar 29 Nov 21:03 WIB: **#356 / 22.735**, prize_rank 352, rate & interval identik | VERIFIED — paket kini tertinggal 1 peringkat karena field tumbuh; bukan kesalahan paket |
| 9 | Waktu submit | 17 Nov 2026 15:53 WIB (ENTRY-IDENTITY) | RAW-DATA: `created_at 2026-11-17T08:53:41.577Z`, receipt server_time sama, entry_message Issued At `2026-11-17T08:53:39.381Z` → 15:53 WIB | ✅ COCOK — VERIFIED |
| 10 | Grade selesai | (implisit) | run finished `2026-11-17T08:54:17.309Z`; submission `updated_at 2026-11-17T09:03:47.048Z` | VERIFIED |
| 11 | Commit | 1a6e00b9… (ENTRY-IDENTITY) | RAW-DATA `commit_sha` sama; HEAD repo lokal sama | ✅ COCOK — VERIFIED |
| 12 | Dossier | 1.450.170 byte, sha e5abae25… | `artifact_bytes 1450170`, `artifact_sha256 e5abae2584ab…` | ✅ COCOK — VERIFIED |
| 13 | Gate | valid=1 | performance.scores.valid = 1 | ✅ COCOK — VERIFIED |
| 14 | Authorship | 985 baris, 600 authored (60,9%), 200 read, 185 absent, 0 pasted; biaya $49,66 | RAW-DATA `authorship.summary` + `cost.micro_usd 49660720` | ✅ COCOK — VERIFIED |
| 15 | "93,7520%" (baris "v2 dugaan") | ENTRY-IDENTITY menandai UNKNOWN, tidak ditemukan di dokumen internal | Audit ini juga tidak menemukannya di RAW-DATA/status mana pun | UNKNOWN — tetap sebagaimana ditandai paket (penandaan paket BENAR) |

Catatan item 4: angka 96,3000% di paket berasal dari kutipan API di JUDGE-FEEDBACK §1 (`"interval90": [0.933107, 0.963]`) — API menyajikan high terbulatkan ke 0,963, sedangkan field micro mentah di objek yang sama adalah 962967 (96,2967%) dan konsisten persis dengan rate ± 1,6449×SE. Jadi bukan dua angka yang bertentangan secara substansi: **96,2967% adalah nilai presisi penuh; 96,3000% adalah pembulatan penyajian API**. Untuk perhitungan apa pun pakai 96,2967%.

Catatan item 6: interval 95% [91,68 ; 97,93] tidak dapat diturunkan dari SE yang tercatat (94,8037 ± 1,96 × 0,9076 = [93,0248 ; 96,5826]) — jadi angka §1 itu berasal dari penyajian API lain yang tidak ada di RAW-DATA dan tidak dapat direkonsiliasi dari bukti yang dipegang. Label: REPORTED, jangan dikutip sebagai terverifikasi.

## C4. Register label bukti (ringkas)

- VERIFIED saat audit ini: semua angka A1 (kedua snapshot + pull segar), seluruh hitungan A2/A3, traded-set 125, ketidakbenaran JUDGE-FEEDBACK §2, kecocokan C3 item 1–5, 7, 9–14.
- REPORTED: garis 18 Nov 94,00% (dari EXPERIMENT-RESULTS E4, tidak ditarik ulang); interval 95% JUDGE-FEEDBACK §1; riwayat rank #123/#223 (dari log entry-watch, snapshot mentahnya tidak dibuka ulang satu per satu).
- UNKNOWN: isi ekor 39 reason yang terpotong; besar garis screening pada deadline 14 Des; keberadaan/angka submission awal akun (93,7520%); penilaian kriteria 5 oleh judge (tidak ada teksnya).

---

*Audit A+C selesai. Tidak ada tindakan eksternal apa pun yang diambil selain GET read-only ke API make.fun dengan kredensial akun sendiri (metode yang sama dengan pemantauan entry-watch yang sudah berjalan). HOLD tetap berlaku penuh.*
