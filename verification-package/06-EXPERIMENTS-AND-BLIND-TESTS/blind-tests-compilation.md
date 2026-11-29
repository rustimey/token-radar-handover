# Kompilasi Tiga Blind Test Lokal — v2.1 vs v2.2

Semua test di bawah adalah penilaian dossier anonim oleh reviewer subagent lokal dengan rubrik resmi 5 kriteria (perbedaan pertama yang menentukan, gaya penilaian dev server). Sumber per test dicantumkan; yang tidak tercatat di sumber ditandai REPORTED/tidak terlampir — tidak dilengkapi dari ingatan.

⚠️ **Catatan penomoran (apa adanya):** dokumen-dokumen lama memakai dua skema nomor yang bertabrakan. Test 17 Nov disebut "ronde 3" di EXPERIMENT-RESULTS.csv baris E3 dan di recovery-token-radar.md (penomoran ronde reviewer keseluruhan), tetapi DECISION 18 Nov menyebut test 18 Nov sebagai "ronde 2" (penomoran khusus pasangan v2.2-vs-v2.1) dan menyebut test 17 Nov sebagai ronde pertamanya. Kompilasi ini memakai urutan kronologis Test 1/2/3 agar tidak rancu.

---

## Test 1 — 17 Nov 2026 (sumber: EXPERIMENT-RESULTS.csv baris E3; recovery-token-radar.md §2 butir 46)
- **Reviewer:** satu reviewer buta lokal ("Kimo Asisten Reviewer Buta ronde 3"), membaca dossier kedua versi utuh.
- **Panggilan:** 2 — kedua urutan penyajian A/B. Pemetaan label A/B per panggilan tidak dilampirkan di dokumen sumber (kunci acak saat itu); hasil per versi diketahui dari vonisnya.
- **Margin:** 3 pada kedua panggilan → skor 0,80 per panggilan.
- **Agregat: v2.2 0,80 — v2.1 0,20.**
- **Kriteria penentu:** kriteria 2 (kalibrasi cakupan kini konsisten — terukur 81% tampilan vs target 80% — + pengungkapan aturan keluarga kecil). Diperkuat kriteria 4 (scatter terlihat di screenshot detail). **Kriteria 3 (farm) justru dimenangkan tipis oleh v2.1.**
- Status bukti: REPORTED (dokumen internal; berkas verdict aslinya review-buta-radar-v22-2026-11-17.md di catatan lokal proyek, tidak disalin ke paket ini).

## Test 2 — 18 Nov 2026 (sumber: recovery-token-radar-DECISION.md §3 "Blind Test Ronde 2")
- **Reviewer:** subagent independen BARU yang belum pernah menilai pasangan ini; hanya membaca dua dossier anonim, label diacak lemparan acak OS, kunci tersegel dan dibuka setelah vonis terkunci (`/tmp/blind-r2/VERDICT.md` saat itu).
- **Panggilan:** 2 — urutan A→B dan B→A, **sepakat penuh**; mereplikasi persis agregat Test 1 dengan reviewer berbeda.
- **Margin:** DECISION tidak mencatat angka margin per panggilan secara eksplisit; yang tercatat adalah margin per kriteria, konsisten di dua panggilan: K1 radar v2.2 +1 (pengungkapan keluarga kecil di permukaan); **K2 model & kejujuran kalibrasi v2.2 +3 (KRITERIA PENENTU)** — board v2.2 terukur 81% terhadap target 80% + derivasi BAND_CAL tertulis terbuka, vs v2.1 terukur 78% terhadap klaim 80% yang sama dan caption "narrowed and re-centred" yang tidak didukung kode; K3 farm seri (struktur/gas/biaya identik; ukuran posisi berbeda mekanis mengikuti lebar band); K4 dashboard v2.2 +1 (scatter terlihat di bingkai detail); K5 keseluruhan v2.2 +1.
- **Agregat: v2.2 0,80 — v2.1 0,20** (konsisten dengan skor 0,80 per panggilan).
- Angka proof yang bertahan saat test: cakupan 80,8% ≥ 80%; median error ×3,6548; harga titik 204/204 byte-identik (kini REPRODUCED ulang — lihat Bagian 05 `comparison-proof.md`).
- Status bukti: REPORTED (dokumen DECISION; file verdict tersegel di /tmp saat itu, tidak disalin ke paket ini).

## Test 3 — 29 Nov 2026 (sumber: BLIND-TEST-TAMBAHAN.md, disalin utuh ke folder ini)
- **Reviewer:** subagent reviewer independen baru (belum terlibat ronde mana pun), buta terhadap pemetaan versi selama penilaian.
- **Pengacakan (terdokumentasi di berkasnya):** `shuf -e heads tails -n 1` → heads → Versi P menjadi "A". **Unblind: A = v2.1 (`token-radar-v2/`), B = v2.2 (`token-radar-v22-scratch/`).**
- **Panggilan:** Call 1 urutan A-dulu → verdict B, **margin 3** (B 0,80 / A 0,20), dikunci tertulis sebelum Call 2 dinilai. Call 2 urutan B-dulu → verdict B, **margin 3** (B 0,80 / A 0,20).
- **Agregat: v2.2 (B) 0,80 — v2.1 (A) 0,20.**
- **Kriteria penentu:** kriteria 2 — kejujuran kalibrasi interval (B terukur 81% memenuhi klaim 80%; A 78% melawan klaimnya sendiri; label "fitted, shrunk: 1x" A untuk family 1-comp dinilai menyesatkan vs pengungkapan `*`/"none" B), diperkuat kriteria 4 (scatter terlihat di screenshot detail B, tidak di A). Kriteria 1, 3, 5 seri.
- **Kalibrasi margin (kata reviewernya):** bukan 4–5 karena nilai titik, ranking, screening, farm plan, dan halaman kedua versi pada dasarnya radar yang sama; bukan 1–2 karena selisihnya menyentuh kriteria 2 secara langsung dan terbukti dari angka yang dicetak masing-masing versi sendiri.
- Status bukti: berkas verdict lengkap termasuk reason per call (±600 karakter, gaya judge) ada di `BLIND-TEST-TAMBAHAN.md` folder ini.

---

## Ringkasan
| Test | Tanggal | Reviewer | Call 1 | Call 2 | Agregat |
|---|---|---|---|---|---|
| 1 | 17 Nov 2026 | Reviewer buta lokal (1) | margin 3 → v2.2 | margin 3 → v2.2 | v2.2 0,80 – v2.1 0,20 |
| 2 | 18 Nov 2026 | Subagent independen baru (1) | sepakat → v2.2 | sepakat → v2.2 | v2.2 0,80 – v2.1 0,20 |
| 3 | 29 Nov 2026 | Reviewer independen baru (1) | margin 3 → B (v2.2) | margin 3 → B (v2.2) | v2.2 0,80 – v2.1 0,20 |

Ketiga test sepakat penuh, dan kriteria penentunya sama: kriteria 2 (kalibrasi + pengungkapan).

## Batasan (berlaku untuk ketiganya)
Semua blind test ini **lokal**: satu reviewer per test (tiga reviewer berbeda, semuanya subagent dari tim yang sama), satu pasangan lawan (v2.1 saja), materi dossier-ekivalen yang dibaca dari repo — bukan heat server, bukan juri resmi, dan tidak melibatkan satu pun dari ±22.000 dossier pesaing yang sumbernya ditahan server. Konsistensi 0,80–0,20 tiga kali membuktikan bahwa perbedaan kedua versi terbaca konsisten oleh replika rubrik kami; **blind test lokal bukan bukti hasil server** — tidak ada angka di folder ini yang memprediksi rate, peringkat, atau lolos-tidaknya v2.2 di penilaian resmi make.fun (dinyatakan juga di ARCHIVE: "Blind test adalah replika rubrik lokal, bukan bukti penilaian juri resmi").
