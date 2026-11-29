# Judge — metode agregasi & asal data (provenance)
- Paket: 03-JUDGE-RAW-DATA/judge-method-and-provenance.md | Disusun: 2026-11-29 21:22:08 WIB | Status akses: tersedia

## Isi folder ini
- judge-raw-full.json — salinan UTUH objek scores[0].judge dari RAW-DATA.json (ekspor submission akun sendiri), tanpa perubahan isi. Heat sha256: 6efac00d76b9d03b3c0ae068bbe311833108dd46f2e11df3f8d5b229b561f8f1; format verdict: v2; invalid_calls tercatat di file.
- judge-calls.csv — ekstraksi mekanis 40 call dari objek yang sama: 20 match × 2 call. Kolom complete_or_truncated memakai aturan di bawah; teks reason disalin APA ADANYA — yang terpotong TIDAK direkonstruksi.

## Asal data (provenance) — pisahkan dengan tegas
- Data judge ini berasal dari **ekspor privat akun sendiri**: GET https://make.fun/api/submissions/01a1e8b6-4451-7366-9960-89a636c023ab dengan x-api-key akun @tommypattrik (objek yang sama tersimpan sebagai RAW-DATA.json, 29 Nov 18:51 WIB, dan ditarik ulang 2026-11-29 21:22:08 WIB — isi judge identik karena grade selesai 17 Nov 2026 dan updated_at tidak berubah). Ini BUKAN API publik tanpa autentikasi.
- Menurut RULES.txt bagian "What is public", reason judge memang diterbitkan publik dalam final kit (maks 600 karakter, boleh terpotong di tengah kalimat) — jadi keberadaan reason di ekspor ini konsisten dengan aturan, dan batas 600 char adalah batas PUBLIKASI, bukan kerusakan data kami.
- Model judge tercatat per call di CSV (kolom model): z-ai/glm-5.3-flash. Lawan di seluruh 20 match adalah dashboard house (4 anchor + rung r2/r3), BUKAN entry peserta lain — tercatat di kolom opponent_kind/opponent_file.

## Metode agregasi (dari RULES.txt, bagian The judge / Ranking)
- Tiap call: entry yang dipilih judge mendapat 0,5 + 0,1 × margin (margin 1–5 → 0,6–1,0); lawannya mendapat sisanya. Skor game (match) = rerata 2 call (urutan A/B dibalik agar posisi tidak menguntungkan).
- Rating: fit Bradley–Terry atas seluruh game heat melawan kekuatan tetap dashboard house; win rate yang dilaporkan = peluang menang harapan melawan empat anchor tetap; interval 90% = rate ± 1,6449 × SE.
- Angka v2.1 hasil agregasi itu (dari objek submission): rate 94,8037%, SE 0,9076 pt, interval [93,3107% ; 96,2967%], 20-0-0, provisional = true, finalist = false.

## Lengkap vs terpotong (aturan penandaan CSV)
- Aturan kit: reason dipotong pada 600 karakter. Penandaan: reason tepat 600 char = truncated; <600 char dan berakhir dengan tanda akhir kalimat utuh = complete; <600 char tetapi berakhir di tengah kata/kalimat = truncated.
- Hasil hitung atas 40 call: **39 truncated, 1 complete**. Satu-satunya yang complete: match 18, call 1 (555 char, berakhir "B wins clearly."). Isi ekor 39 reason yang terpotong TIDAK tersedia di sumber mana pun yang kami pegang (UNKNOWN) dan tidak direkonstruksi di paket ini.

## Yang TERCATAT vs INTERPRETASI internal (jangan dicampur)
- TERCATAT (fakta judge, ada di judge-raw-full.json / judge-calls.csv): verdict, margin, first, model, opponent, points, reason apa adanya.
- INTERPRETASI internal Muse Utama (BUKAN kata judge): pengelompokan reason per lima kriteria resmi, hitungan penyebutan fungsi (fitComps dsb.), dan kesimpulan "kriteria 2 penentu / kriteria 4 kelemahan" — semua itu ada di ~/workspace/makefun/token-radar-audit-2026-11-29/AUDIT-A-C-V21.md §A2 dan harus dibaca sebagai analisis kami, bukan sebagai data judge.
