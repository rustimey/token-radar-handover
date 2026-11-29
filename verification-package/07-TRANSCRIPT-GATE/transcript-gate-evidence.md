# TRANSCRIPT GATE — BUKTI PER CHECK (Token Radar, kandidat v2.2 atas dasar entry v2.1)

Disusun: 29 Nov 2026. Sumber bukti utama: `AUDIT-B-V22.md` (audit segar 29 Nov 2026 21:02–21:05 WIB, disalin ke folder ini), `recovery-token-radar-DECISION.md` (paket handover, prep 18 Nov 2026), log kit check mentah di folder `09-EXECUTION-LOGS/`, dan `usage-evidence.txt` (query dijalankan ulang 29 Nov 2026, folder ini).
Kit yang dipakai untuk semua check lokal: **kit-fresh-2026-11-18** (`harness@6cd2f7103e5cc31f28573f71a7e208d605616f58b034ff6d32bbc81b30d8d945`, node v26.13.1) — kit terbaru di workspace.
Label: VERIFIED = dibuktikan ulang dari file/perintah pada audit 29 Nov · REPORTED = hanya dari dokumen lama · UNVERIFIED = tidak dapat dibuktikan.

PENTING: tidak ada transcript gate yang pernah dijalankan SERVER untuk v2.2 (v2.2 tidak pernah disubmit). Semua status di bawah adalah hasil check LOKAL kit atas set 3 sesi. Transcript gate v2.1 di server LOLOS pada 17 Nov 2026 — buktinya submission v2.1 ter-grade (valid=1, grade finished; lihat folder 03/RAW-DATA dan `08-OFFICIAL-RULES/official-checks-register.md`).

## 1. Daftar sesi asli + hubungan parent/subagent

| Sesi (agent id) | Peran | Dibuat (UTC) | Rentang timestamp (UTC) | Ukuran file | Catatan struktur |
|---|---|---|---|---|---|
| `e5a64db8-2c93-4618-bbc1-e014f44cec65` | v2.1 builder A | 17 Nov 2026 08:06:54 | 08:06:54–08:18:58 | 318 baris jsonl | — |
| `c6f33cd4-9760-4c14-87e1-107a5906a647` | v2.1 builder B | 17 Nov 2026 08:24:18 | 08:24:18–08:46:41 | 751 baris jsonl | memuat 1 `compaction_checkpoint` → file adalah irisan pasca-kompaksi |
| `bb703ea2-f7d2-4b28-a3d8-21f372b41a10` | v2.2 builder (satu-satunya penulis delta v2.2; 68 penyebutan BAND_CAL) | 17 Nov 2026 10:26:31 | 10:26:31–10:32:39 | 181 baris jsonl | dibuka pada `seq 5235` → irisan lanjutan, bukan sesi utuh dari prompt awal |

Hubungan parent/subagent (VERIFIED dari file, AUDIT-B §3):
- `sessions.json` tiap agent hanya mendaftarkan sesinya sendiri — **tidak ada tautan parent** yang tercatat di file.
- Rantai induk **tidak utuh**: sesi v2.2 mulai di seq 5235; sesi v2.1-B membawa compaction_checkpoint. Bundle aturan kit terbaru menuntut rantai sesi induk penuh sampai sesi prompt manusia asli; rantai itu tidak dapat dirangkai dari file yang ada.
- File sesi mentahnya sendiri: **RESTRICTED** (lihat `RESTRICTED.md` folder ini).

## 2. Bukti system prompt & instruksi harness

- **TIDAK ADA file sesi yang membawa system prompt harness** (VERIFIED, AUDIT-B §3a). Bukti: struktur ketiga file identik — 1 item `session_header` + item-item pesan/tool saja; tidak ada item system prompt dan tidak ada pesan berperan system.
- Konfirmasi dari sisi kit: check `transcripts_run_record` pada mode lepas FAIL — "the upload carries no run record (a bundle's manifest.run, or makefun-run.json beside loose transcripts)".
- Perbedaan versi aturan yang relevan (lihat `08-OFFICIAL-RULES/checksums.md`): salinan RULES.txt di dalam kit-fresh-2026-11-18 menyatakan bundle **tidak menulis bundle** sampai `--system-prompt <file>` diberikan, dan entry yang diterima sejak 18 Nov 2026 12:00 UTC tanpa system prompt **ditolak**. Salinan RULES.txt paket (yang lebih lama) belum memuat kalimat itu. Penilaian atas dasar teks mana yang mengikat = pertanyaan terbuka untuk ChatGPT.

## 3. Status ke-10 check (kit check Varian C — 3 sesi asli sebagai direktori, 29 Nov 21:02 WIB: 12 PASS, 2 FAIL, 7 SKIP, 3 at-submission)

| # | Check | Status | Bukti persis |
|---|---|---|---|
| 1 | transcripts_present | **PASS** (dengan sesi) / FAIL tanpa sesi = item at-submission | "3 agent sessions parsed (3 muse-app)". Tanpa `--transcripts`: FAIL "no transcripts were uploaded" (Varian A: 5 PASS, 1 FAIL, 15 SKIP, 3 at-submission — satu-satunya FAIL adalah ini). |
| 2 | transcripts_recorded | **PASS — tidak ada sesi handed_over** | Check: "every session is a log a harness recorded… (3 sessions)". Pemeriksaan file langsung: field `"handed_over"` muncul **0 kali** di ketiga file; kata itu hanya muncul di teks percakapan (kutipan RULES/brief). → risiko `handed_over_places none` (peringkat tanpa tempat berbayar): tidak ada pada set sesi ini. |
| 3 | thinking_wellformed | **PASS** | "3 sessions, 828 messages: every timestamp present and in order, 450 tool results each answering its own earlier call" |
| 4 | thinking_in_window | **PASS** | "all 593 timestamps lie between the opening at 2026-11-14T10:00:00.000Z and the receipt". Rentang per sesi di §1 — semua 17 Nov, di dalam jendela kompetisi. |
| 5 | thinking_committed | **UNVERIFIED (SKIP by design)** | "the entry is not signed" — hanya dapat dinilai saat submit bertanda tangan; di luar mandat read-only. Bukan FAIL. |
| 6 | thinking_reproduces | **PASS 59,4%** | "586 of 986 counted lines (59.4%: 586 authored, 0 pasted), at least 30% required; the entrypoint main.ts has 49 authored lines". Sesi v2.2 sendirian hanya menyumbang ±54 baris terkredit (delta 6 file); angka yang berlaku adalah set lengkap 3 sesi sesuai aturan kit. |
| 7 | thinking_turns | **PASS** | "234 assistant turns with text or thinking, at least 5 required" |
| 8 | thinking_priced | **FAIL pada mode lepas — baris usage ADA di muse.db, belum terbukti lolos** | Check Varian C: "3 Muse app sessions carry 0 usage rows, at least 1 required" (baris usage tidak melekat pada file lepas). Bukti pendukung: query read-only 29 Nov 2026 ke `agent.agent_message_token_usage` (muse.db) → tepat 1 baris usage per agent, termasuk v2.2 `bb703ea2…` input **4.438.724** / output **45.203** token (output mentah: `usage-evidence.txt`). File ekspor usage lama hanya memuat 2 baris sesi v2.1 → ekspor segar = pekerjaan produksi bundle, belum ada. Ketiga file sesi juga "names no model" (catatan check, bukan penolakan). |
| 9 | thinking_revised | **PASS** | "dashboard/app.js takes its final content from 33 messages that write or edit it (main.ts from 1), at least 2 required" |
| 10 | thinking_fresh | **CATATAN (SKIP) — bukan penolakan, tidak memotong hadiah** | "only 532 of 586 credited lines (90.7%) come from sessions that show the anchor line… every one required: bb703ea2-…". Verifikasi file: baris anchor PENUH (`makefun anchor b448439f80f5d21a00ac902ab33527763e36a989 round 34033163`) ada di dua sesi v2.1, **tidak pernah ada di sesi v2.2** (hanya kutipan parsial "drand round 34033163"). Teks RULES sendiri: check ini turun sebagai catatan; entry tidak ditolak dan hadiah dibayar seperti biasa. |
| + | transcripts_run_record (check tambahan di kit terbaru) | **FAIL pada mode lepas** | "the upload carries no run record (a bundle's manifest.run, or makefun-run.json beside loose transcripts), which an entry received from 17 November 2026 (00:00 UTC) must [carry]" — artefak mode lepas; dipenuhi oleh bundle produksi, bukan oleh file sesi mentah. |

Varian B (transkrip lepas sebagai tar.gz buatan audit): FAIL `transcripts_present` — "bundle: no manifest.json at the archive root". Tar sesi lepas bukan bundle yang sah; dicatat agar tidak ada yang mengklaimnya sebagai bundle.

## 4. Bukti usage records & Muse app usage rows

- Query dijalankan ulang 29 Nov 2026 oleh penyusun paket ini (bukan hanya kutipan): lihat `usage-evidence.txt` — SQL + output mentah JSON.
- Hasil: `e5a64db8` 1 baris (input 15.466.611 / output 65.143); `c6f33cd4` 1 baris (input 23.481.114 / output 164.519); `bb703ea2` 1 baris (input 4.438.724 / output 45.203). Konsisten persis dengan AUDIT-B §2 (query 29 Nov 21:04 WIB).
- Yang BELUM ada: file ekspor `--muse-usage` segar yang memuat ketiga baris (file lama hanya 2 baris v2.1). Tanpa lampiran itu saat bundle, thinking_priced gagal seperti pada mode lepas.

## 5. Privacy residue + daftar data pribadi yang wajib redaksi

Pemindaian pola atas ketiga file sesi (VERIFIED, skrip audit 29 Nov 21:04 WIB; hitungan kemunculan):

| Pola | v2.2 (bb703ea2) | v2.1-A (e5a64db8) | v2.1-B (c6f33cd4) |
|---|---|---|---|
| Alamat email (apa pun) | 3 — semuanya `kimo@heyiya.ai` (identitas agen) | 11 | 27 |
| Nama "Tommy" | 12 | 48 | 322 (termasuk "Tommy Patrick" 6×, email tommyfattrik 2×, @simamora188 22×) |
| Path `/home/hatch` | 109 | 128 | 260 |
| Alamat ETH `0x…` | 0 | 0 | 17 |
| Nomor HP internasional | 0 | 0 | 0 |
| API key pola `af_…` | 0 | 0 | 0 |

Mekanisme redaksi kit (dari teks RULES): bundle secara bawaan menghapus alamat email, path folder home, username, dan kredensial. Yang **wajib `--redact` manual** per detail:
- Nama lengkap "Tommy Patrick" dan nama "Tommy" (tidak otomatis; terbanyak di sesi v2.1-B).
- Handle X `@simamora188` (22× di v2.1-B).
- Alamat email pribadi (tommyfattrik@…, 2× di v2.1-B — sebagian tertolong strip otomatis email, tetap masuk daftar periksa).
- 17 alamat ETH di sesi v2.1-B (bukan kredensial, tetapi data pribadi/keuangan yang tidak dibutuhkan judging).
- Residu yang lebih luas ada di luar 3 file sesi: bundle yang sah menuntut transkrip chat induk PENUH + file instruksi induk (AGENTS.md, MEMORY.md, system prompt) ikut terunggah — inilah inti isu G2. Kata "Tommy" TIDAK muncul di kode entry (grep main.ts + dashboard/ + lib/ = 0), jadi redaksi nama tidak merusak pencocokan kode↔transkrip. Peringatan RULES: meredaksi kode/file yang dikirim/tool output/reasoning dapat berujung diskualifikasi — redaksi hanya untuk detail pribadi.

## 6. Bagian yang tidak dapat dipulihkan / diproduksi secara sah dari bukti yang ada

1. **Bundle transcript lengkap yang sah untuk v2.2** — belum bisa ditulis dari file sesi yang ada, dua-duanya terverifikasi ulang 29 Nov: (a) tidak ada sesi yang membawa system prompt harness (§2); (b) rantai induk tidak utuh (§1). Menutupnya adalah pekerjaan produksi saat submit (system prompt agen utama + rantai parent), di luar mandat read-only dan TIDAK dikerjakan untuk paket ini. Tidak ada transcript yang dibuat/direkonstruksi/diubah untuk menutup celah ini — dilarang oleh arahan Tommy dan oleh aturan kit (transcript fabrikasi = diskualifikasi).
2. **Ekspor usage segar 3 baris** — datanya ada di muse.db (§4), file ekspornya belum ada.
3. **Penilaian server atas transcript gate v2.2** — tidak ada dan tidak dapat ada tanpa submission; semua status §3 adalah check lokal.

## 7. Sumber file bagian ini
- `AUDIT-B-V22.md` (folder ini; asal: ~/workspace/makefun/token-radar-audit-2026-11-29/, 29 Nov 2026).
- `usage-evidence.txt` (folder ini; query 29 Nov 2026).
- `recovery-token-radar-DECISION.md` (paket handover; prep 18 Nov 2026 21:49–21:57 WIB — hasil awalnya konsisten dengan verifikasi ulang 29 Nov).
- Log mentah: folder `09-EXECUTION-LOGS/` (kit-check-no-transcripts / kit-check-with-loose-sessions / kit-check-transcripts-dir, 29 Nov 2026).
