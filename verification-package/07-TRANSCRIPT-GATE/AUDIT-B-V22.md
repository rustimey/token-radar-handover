# AUDIT B — Token Radar v2.2 (verifikasi ulang, bukti segar)

**Tanggal audit:** Minggu, 29 Nov 2026, 21:02–21:05 WIB (log mentah bertanda UTC 14:02–14:03Z).
**Mandat:** arahan audit final Tommy 29 Nov 2026 — lokal & read-only. TIDAK ada submission, bundle untuk submit, wallet, transaksi, atau pemakaian kuota. Repo v2.1 (`token-radar-v2/`) tidak disentuh. Repo scratch tidak berubah: HEAD `16bf39e41b8ac756b011ddd8f44cf3d5860c7544`, `git status` bersih sebelum & sesudah semua langkah (VERIFIED, perintah git di awal & akhir audit).
**Label:** VERIFIED = dibuktikan ulang dari file/perintah pada audit ini · REPORTED = hanya dari dokumen lama · UNKNOWN = tidak dapat dibuktikan.

Berkas bukti di folder ini: `kit-check-no-transcripts-2026-11-29.txt`, `kit-check-with-loose-sessions-2026-11-29.txt` (varian tar tanpa manifest — gagal parse, lihat §1), `kit-check-transcripts-dir-2026-11-29.txt`.

---

## 1. Official kit check lokal (kit TERBARU)

- Kit terbaru yang ada di workspace (VERIFIED, `kit.json` ketiga salinan dibandingkan): `~/workspace/makefun/kit-fresh-2026-11-18/token-radar-01-kit/`, `harness@6cd2f7103e5cc31f28573f71a7e208d605616f58b034ff6d32bbc81b30d8d945 node v26.13.1` — lebih baru dari kit 17 Nov (`harness@178554e7…`) dan kit lama (`harness@dbc4af3…`). Tidak ada salinan token-radar-01 yang lebih baru di workspace.
- **Varian A — tanpa transkrip** (29 Nov 21:02 WIB): `node <kit>/cli/makefun.mjs check --kit <kit-2026-11-18> --repo token-radar-v22-scratch`.
  Hasil: **5 PASS, 1 FAIL, 15 SKIP, 3 at-submission.**
  - PASS: competition_open, snapshot (12 file, 1.082.916 byte, dalam batas intake), license_osi (MIT SPDX), entrypoint (main.ts → node22), repo_created_after_open (akar beacon `b448439f…`, drand round 34033163, 17 Nov 08:07:33 UTC ≥ pembukaan).
  - **FAIL satu-satunya: `transcripts_present` ("no transcripts were uploaded")** — item kelas at-submission, BUKAN kegagalan substansi repo. Profil identik dengan yang dilaporkan DECISION 18 Nov untuk check yang sama.
  - SKIP yang relevan: prerequisites & committed_secret (di luar wewenang check / tanpa --dotenv), strategy_note (tidak diminta kompetisi), seluruh check transkrip lain (tidak ada sesi untuk dibaca), repo_public (entry source-bundle).
- **Varian B — transkrip lepas sebagai tar.gz** buatan audit: FAIL `transcripts_present` — "bundle: no manifest.json at the archive root". Tar sesi lepas BUKAN bundle yang sah; tidak diklaim sebagai apa pun selain bukti bahwa format itu ditolak.
- **Varian C — transkrip lepas sebagai direktori** (`--transcripts /tmp/auditb-tx`, 3 file .jsonl sesi asli): **12 PASS, 2 FAIL, 7 SKIP, 3 at-submission** — rincian di §2. Dua FAIL-nya adalah artefak mode file-lepas (usage rows & run record memang melekat saat bundle produksi, bukan cacat kandidat) — konsisten dengan DECISION §1 (REPORTED di sana, kini VERIFIED ulang di sini dengan perintah yang sama).

## 2. Audit 9 transcript checks (set 3 sesi, bukti log asli)

Sesi yang dinilai (VERIFIED, identifikasi dari isi sesi sama seperti DECISION):
- v2.1 builder A: `e5a64db8-2c93-4618-bbc1-e014f44cec65` (dibuat 17 Nov 08:06:54 UTC; 318 baris jsonl)
- v2.1 builder B: `c6f33cd4-9760-4c14-87e1-107a5906a647` (17 Nov 08:24:18 UTC; 751 baris; memuat 1 `compaction_checkpoint`)
- v2.2 builder: `bb703ea2-f7d2-4b28-a3d8-21f372b41a10` (17 Nov 10:26:31 UTC; 181 baris; 68 penyebutan BAND_CAL; satu-satunya sesi penulis delta v2.2)

| # | Check | Vonis | Bukti segar (Varian C, 29 Nov 21:02 WIB, kecuali disebut lain) |
|---|---|---|---|
| 1 | transcripts_present | **PASS** (dengan sesi) / FAIL tanpa sesi = at-submission | "3 agent sessions parsed (3 muse-app)" |
| 2 | transcripts_recorded | **PASS — TIDAK ADA sesi handed_over** | Check: "every session is a log a harness recorded… (3 sessions)". Pemeriksaan file langsung: field `"handed_over"` muncul **0 kali** di ketiga file; kata itu hanya muncul di dalam teks percakapan (kutipan RULES.txt & brief yang menyebut larangan sesi handed_over). → risiko kehilangan kelayakan hadiah karena handed_over_places none: **tidak ada** pada set sesi ini. |
| 3 | thinking_wellformed | **PASS** | "3 sessions, 828 messages: every timestamp present and in order, 450 tool results each answering its own earlier call" |
| 4 | thinking_in_window | **PASS** | "all 593 timestamps lie between the opening at 2026-11-14T10:00:00.000Z and the receipt". Rentang per sesi (dari file): 17 Nov 08:06:54–08:18:58, 08:24:18–08:46:41, 10:26:31–10:32:39 UTC — semua di dalam jendela. |
| 5 | thinking_committed | **UNVERIFIED (SKIP by design)** | "the entry is not signed" — check ini hanya bisa dinilai saat submit bertanda tangan; di luar mandat audit. Bukan FAIL. |
| 6 | thinking_reproduces | **PASS 59,4%** | "586 of 986 counted lines (59.4%: 586 authored, 0 pasted), at least 30% required; the entrypoint main.ts has 49 authored lines". Catatan: sesi v2.2 sendirian hanya menyumbang ±54 baris terkredit (delta 6 file) — angka yang berlaku adalah set lengkap 3 sesi, sesuai aturan kit. |
| 7 | thinking_turns | **PASS** | "234 assistant turns with text or thinking, at least 5 required" |
| 8 | thinking_priced | **FAIL pada mode lepas — DAPAT DIPENUHI saat bundle, belum terbukti lolos** | Check Varian C: "3 Muse app sessions carry 0 usage rows, at least 1 required" (baris usage tidak melekat pada file lepas). Bukti pendukung segar: tabel `agent.agent_message_token_usage` (muse.db, ditanyakan 29 Nov 21:04 WIB) memuat **1 baris usage untuk masing-masing dari ketiga agent**, termasuk sesi v2.2 `bb703ea2…` (input 4.438.724, output 45.203 token). File usage lama `token-radar-v2-muse-usage.jsonl` hanya memuat 2 baris (dua sesi v2.1) — ekspor segar yang memuat baris bb703ea2 adalah pekerjaan produksi bundle saat submit, belum ada. Ketiga file sesi juga "names no model" (catatan check, bukan penolakan). |
| 9 | thinking_revised | **PASS** | "dashboard/app.js takes its final content from 33 messages that write or edit it (main.ts from 1), at least 2 required" |
| + | thinking_fresh | **SKIP/CATATAN — bukan penolakan** | "only 532 of 586 credited lines (90.7%) come from sessions that show the anchor line… every one required: bb703ea2-…". Verifikasi file langsung: baris anchor PENUH (`makefun anchor b448439f80f5d21a00ac902ab33527763e36a989 round 34033163`) ada di dua sesi v2.1, **tidak pernah ada di sesi v2.2** — di sana hanya kutipan parsial "drand round 34033163". Teks check sendiri (RULES.txt): catatan, entri tidak ditolak, hadiah dibayar seperti biasa. |
| + | transcripts_run_record | **FAIL pada mode lepas** | "the upload carries no run record (a bundle's manifest.run, or makefun-run.json beside loose transcripts), which an entry received from 17 November 2026 (00:00 UTC) must [carry]" — artefak mode lepas; dipenuhi oleh bundle produksi, bukan oleh file sesi mentah. |

## 3. Privacy residue & kelengkapan bundle

Pemindaian pola pada ketiga file sesi (VERIFIED, skrip audit 29 Nov 21:04 WIB; hitungan kemunculan):

| Pola | v2.2 (bb703ea2) | v2.1-A (e5a64db8) | v2.1-B (c6f33cd4) |
|---|---|---|---|
| Alamat email (apa pun) | 3 — semuanya `kimo@heyiya.ai` (identitas agen) | 11 | 27 |
| Nama "Tommy" | 12 | 48 | 322 (termasuk "Tommy Patrick" 6×, email tommyfattrik 2×, @simamora188 22×) |
| Path `/home/hatch` | 109 | 128 | 260 |
| Alamat ETH `0x…` | 0 | 0 | 17 |
| Nomor HP internasional (+\d{9,15}) | 0 | 0 | 0 |
| API key pola `af_…` | 0 | 0 | 0 |

- Bundle kit secara bawaan menghapus email, path home, username, dan kredensial (RULES.txt, VERIFIED dari teks kit). Yang TIDAK otomatis: nama lengkap orang — kit mewajibkan `--redact` manual per detail. Nama "Tommy"/"Tommy Patrick" dan handle X berada di dalam teks sesi (terutama sesi v2.1-B) dan **akan ikut terbawa bila bundle dibuat tanpa redaksi manual**. Kata "Tommy" TIDAK muncul di kode entri v2.2 (grep atas main.ts + dashboard/ + lib/: 0 hasil), jadi redaksi nama tidak merusak pencocokan kode↔transkrip.
- File konteks yang ikut bundle (AGENTS.md, MEMORY.md, system prompt, instruction files induk) memuat residu yang jauh lebih luas daripada file sesi builder — inilah inti isu G2 lama: bundle yang sah menuntut rantai sesi induk PENUH sampai prompt manusia asli, dan instruksi induk ikut terunggah. Penilaian audit: residu privat yang akan ikut = transkrip chat induk penuh + file instruksi induk, bukan hanya 3 file sesi builder di atas.

**Blocker kelengkapan bundle — TERVERIFIKASI ULANG (dua-duanya):**
- (a) **Tidak ada sesi yang membawa system prompt harness.** Struktur ketiga file identik: 1 `session_header` + item-item pesan/tool saja, tanpa item system prompt; tidak ada pesan berperan system. Kit check Varian C mengonfirmasi dari sisi lain: `transcripts_run_record` FAIL (tidak ada manifest/run record).
- (b) **Rantai induk tidak utuh.** Sesi v2.2 dibuka pada `seq 5235` (bukan awal percakapan) — file-nya irisan lanjutan, bukan sesi utuh dari prompt awal. Sesi v2.1-B memuat `compaction_checkpoint` — bukti langsung file itu irisan pasca-kompaksi. `sessions.json` tiap agent hanya mendaftarkan sesinya sendiri, tanpa tautan parent.
- Kesimpulan §3: **bundle LENGKAP yang sah di bawah aturan kit terbaru BELUM bisa ditulis dari file sesi yang ada** — sama dengan temuan DECISION 18 Nov §2, kini dibuktikan ulang dari file aktual. Menutupnya = pekerjaan produksi bundle saat submit (system prompt agen utama + rantai parent), di luar mandat read-only ini dan TIDAK dikerjakan.

## 4. Reproduksi 2× byte-for-byte

- Input: snapshot kit terbaru `kit-fresh-2026-11-18/token-radar-01-kit/input/snapshot.json`, SHA-256 `42a71213519479f3a180cc5010cbbf6bd18a2447fa0ad29e4c5122b6c9184393` (identik dengan salinan kit 17 Nov — VERIFIED).
- Perintah (persis, dua kali, output terpisah): `cd token-radar-v22-scratch && MAKEFUN_OUTPUT_DIR=/tmp/auditb-run{1,2} node main.ts --input <kit>/input` — Node v24.22.1, 29 Nov 21:03 WIB. Kedua run exit 0; total waktu dinding kedua run ±1,0 detik (perintah gabungan 1.016 ms).
- Hasil (VERIFIED):
  - `board.json` run 1 = run 2: **SHA-256 `23424ac4a70cc23b91722f5a1ea57408467f64ae10df1054e4234a7bc8ad7fd4`** (264.687 byte)
  - `dossier.json` run 1 = run 2: **SHA-256 `e7c915adaa52e4abb6072a119b9d2a69c73790b5806053456759fb4b128cd6fc`** (1.392.887 byte — di bawah cap dossier 1,5 MiB)
  - `diff -rq` atas SELURUH direktori output (board.json, data.js, dossier.json, dashboard/, screenshots/): **identik, tanpa satu pun perbedaan.**
- Repo scratch setelah reproduksi: HEAD tetap `16bf39e…`, status bersih (output ditulis ke /tmp, bukan ke repo).

## 5. Ringkasan vonis Audit B

- Substansi repo v2.2: semua check repo kit terbaru PASS; satu-satunya FAIL tanpa transkrip adalah item at-submission.
- Substansi transkrip: 7 dari 9 check bernama PASS dari bukti log (present, recorded, wellformed, in_window, reproduces 59,4%, turns, revised); thinking_committed UNVERIFIED by design (menunggu tanda tangan submit); thinking_priced FAIL hanya pada mode lepas dan baris usage-nya terbukti ADA di muse.db untuk ketiga sesi termasuk v2.2.
- thinking_fresh: catatan (90,7% ter-anchor; sesi v2.2 tanpa baris anchor penuh) — menurut teks aturan sendiri bukan penolakan dan tidak memotong hadiah.
- Risiko nyata v2.2 BUKAN pada kode/transkrip builder, melainkan pada produksi bundle: system prompt + rantai parent belum dapat dipenuhi dari file yang ada, dan bundle penuh membawa residu privasi chat induk (isu G2) yang wajib redaksi manual.
- Audit ini TIDAK menyimpulkan apa pun tentang performa v2.2 di juri server.
