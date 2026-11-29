# KONTRADIKSI & KLAIM BELUM TERVERIFIKASI — dipertahankan apa adanya, TIDAK diselaraskan

Disalin utuh dari `INDEKS-REVIEW-INDEPENDEN-MUSE1-2026-11-29.md` Bagian 4 dan 5 (dokumen Muse Utama, 29 Nov 2026; asal: ~/workspace/makefun/token-radar-audit-2026-11-29/). Isi di bawah adalah teks indeks tersebut apa adanya; penyalinan ini bukan penilaian baru.

---

## 4. KLAIM YANG MASIH PERLU DIVERIFIKASI (label jujur Muse Utama)
- [REPORTED] Interval 95% v2.1 [91,68 ; 97,93] di JUDGE-FEEDBACK §1 — tidak dapat diturunkan dari SE tercatat (0,9076).
- [UNKNOWN] Angka rate "93,7520%" — tidak muncul di dokumen internal mana pun; asal-usulnya tidak diketahui.
- [UNKNOWN] Gerakan garis screening antara 29 Nov dan deadline 14 Des — garis dipatok ulang saat deadline; tren naik 94,00 → 94,5810 (11 hari) adalah data, proyeksinya bukan.
- [INFERRED] Proyeksi ranking E5 di EXPERIMENT-RESULTS.csv.
- [BELUM RATIFIKASI] Batas keputusan submit 12 Des 17:00 WIB — usulan internal Muse Utama di OPEN-ISSUES #8, bukan keputusan Tommy.
- [PERLU UJI] Kesimpulan blocker bundle v2.2 (AUDIT-B) — didukung bukti file sesi, tetapi kesimpulan "tidak bisa diproduksi" adalah penilaian Muse Utama.
- [PERLU UJI] Tiga blind test lokal 0,80–0,20 untuk v2.2 — semuanya lokal, reviewer dari tim yang sama (subagent Muse Utama), materi dossier-ekivalen; nilai pembuktiannya untuk server adalah pertanyaan terbuka.

## 5. KONTRADIKSI YANG DIPERTAHANKAN (jangan diselaraskan; periksa sendiri)
1. JUDGE-FEEDBACK.md §2/§5 menyatakan alasan judge per match tidak diterbitkan — RAW-DATA.json memuatnya (heat.matches.calls.reason) dan RULES.txt "What is public" menyatakan reason publik maks 600 char. Audit 29 Nov menyimpulkan dokumen lama SALAH (berasal dari endpoint hindsight yang kosong). Periksa ulang kesimpulan ini.
2. Interval atas v2.1: paket menulis 96,3000%; presisi penuh dari data mentah 96,2967% (pembulatan API 0,963). Selisih 0,0033 pt.
3. EXECUTION-LOGS.txt blok [6], OPEN-ISSUES #3, dan FINAL-RECOMMENDATION menyatakan kit check + audit transcript v2.2 TIDAK PERNAH dijalankan dan blind test hanya 1 reviewer — recovery-token-radar-DECISION.md dan AUDIT-B-V22.md mendokumentasikan sebaliknya (prep 18 Nov + verifikasi ulang 29 Nov, blind ronde 2 dan 3 oleh reviewer berbeda). Kedua versi dipertahankan apa adanya.
4. Satu judge call (match 2 vs 4-strong) menulis "1,225 traded protocols"; seluruh call lain dan hitungan langsung dari snapshot menghasilkan 125. Audit menyimpulkan 1.225 adalah kesalahan teks judge (>758 protokol total). Verifikasi hitungan 125 dari tradedSet() di 00-model.js baris 141–147 terhadap snapshot.
5. Rank historis HUB-056 adalah snapshot provisional campuran dua akun tim; angka resmi berbeda (terdokumentasi di paket). Jangan pakai HUB-056 sebagai bukti ranking.

---

## Tambahan dari penyusunan paket verifikasi ini (29 Nov 2026, dilaporkan — bukan bagian indeks Muse 1)

6. **RULES.txt paket vs RULES.txt kit BERBEDA** (temuan baru saat checksums dihitung; rincian di `08-OFFICIAL-RULES/checksums.md`): salinan paket 76.819 byte / SHA-256 `969cd1ed…` vs salinan kit-fresh-2026-11-18 91.340 byte / SHA-256 `75c3873a…`; 73 baris berbeda, termasuk syarat system-prompt dan lima field deklarasi bundle yang hanya ada di salinan kit. competition.yaml kedua salinan byte-identik. Kontradiksi ini TIDAK diselesaikan di paket ini — kedua salinan disertakan utuh di folder 08.
