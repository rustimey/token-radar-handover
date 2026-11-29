# TOKEN RADAR — EVIDENCE INDEX (versi GitHub)

Repo ini adalah salinan publik paket handover Token Radar (make.fun `token-radar-01`)
agar dapat dibaca langsung oleh penilai independen (ChatGPT). Semua dokumen disusun
mengikuti Standar Handover MUSE AI LAB: setiap informasi berlabel
VERIFIED / REPORTED / INFERRED / UNKNOWN. Tanggal paket: 29 November 2026.
Rekomendasi Muse Utama: HOLD bersyarat (lihat FINAL-RECOMMENDATION.md).
Paket ini dokumentasi — bukan izin submission atau perubahan entry apa pun.

## Dokumen paket
| File | Isi |
|---|---|
| MASTER-OVERVIEW.md | Gambaran keseluruhan: kompetisi, mekanisme penilaian, posisi entry kami, 3 pertanyaan strategis |
| OFFICIAL-RULES.md | Aturan resmi diringkas dari kit (file aslinya: RULES.txt + competition.yaml di repo ini) |
| RESEARCH-REPORT.md | Metodologi, temuan F1–F5 (termasuk koreksi asal data), analisis, keterbatasan |
| ENTRY-IDENTITY.csv | Identitas setiap versi entry; penjelasan khusus v2 93,7520% (UNKNOWN) vs v2.1 94,8037% (VERIFIED) |
| EXPERIMENT-RESULTS.csv | Eksperimen terdokumentasi E1–E5 + pernyataan tidak adanya dossier M1–M8 untuk proyek ini |
| RAW-DATA.json | Respons API mentah make.fun 29 Nov 2026: submission v2.1 + leaderboard |
| MODEL-ARCHITECTURE.md | Struktur repo entry, alur model, formula, parameter, riwayat versi |
| SOURCE-CODE.md | Indeks kode entry: file, jumlah baris, authorship, reproduksibilitas |
| EXECUTION-LOGS.txt | Log kompilasi: kit check, submit, gerbang scorer, uji buta, status CLI, penarikan API |
| JUDGE-FEEDBACK.md | Skor server persis + fakta bahwa alasan per match tidak diterbitkan untuk kompetisi ini |
| OPEN-HYPOTHESES.md | Hipotesis H1–H4 yang belum teruji, strategi berhasil/gagal, risiko model |
| OPEN-ISSUES.md | 8 isu terbuka bernomor beserta yang dibutuhkan untuk menutupnya |
| FINAL-RECOMMENDATION.md | Rekomendasi Muse Utama format FACT/ANALYSIS/RISKS/UNRESOLVED/RECOMMENDATION |

## Lampiran bukti & kode
| File | Isi |
|---|---|
| 00-model.js | Kode model lengkap entry v2.1 (363 baris) |
| main.ts | Program utama entry v2.1 (74 baris) |
| RULES.txt | Aturan resmi kit kata-per-kata, termasuk rubrik juri |
| competition.yaml | Definisi resmi kompetisi dari penyelenggara |
| recovery-token-radar.md | Analisis pemulihan 18 Nov 2026: dekomposisi celah skor, risiko Force_Last, kriteria layak-submit |
| recovery-token-radar-DECISION.md | Dokumen Keputusan G2 (penutupan kampanye v2.2, 18 Nov 2026) |
| token-radar-v22-ARCHIVE.md | Arsip beku kandidat v2.2 (tidak pernah disubmit) |
| BRIEFING-CHATGPT-TOKEN-RADAR-MUSE-UTAMA-2026-11-29.md | Briefing pendahulu (HUB-086); paket ini menggantikannya sebagai rujukan utama |
| STANDAR-HANDOVER-MUSE-AI-LAB-2026-11-29.md | Standar dokumentasi yang menjadi dasar paket ini |

## Yang TIDAK ada (dinyatakan agar tidak dicari-cari)
- ID/commit/rate submission awal akun sebelum v2.1 (terganti Force_Last; tidak tersimpan).
- Alasan per match dari juri server (tidak diterbitkan untuk kompetisi ini; endpoint hindsight kosong).
- Dossier/sumber entry pesaing (ditahan server, `source_withheld: true`).
- Dossier eksperimen berlabel M1–M8 untuk Token Radar (tidak pernah ada; label M1–M7 milik audit metodologi proyek news-image di MUSE AI LAB).
- Kit check resmi + audit transkrip untuk v2.2 (tidak pernah dijalankan — OPEN-ISSUES #3).
