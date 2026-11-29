# TOKEN RADAR — MASTER OVERVIEW (Handover untuk ChatGPT)

Disusun oleh Muse Utama (Kimo), 29 November 2026. Sifat: dokumentasi read-only.
Tidak ada entry diubah, tidak ada submission dikirim, tidak ada kuota dipakai.

Konvensi label bukti (dipakai di seluruh paket):
- **VERIFIED** — diperiksa langsung dari sumber (API make.fun / file kit resmi / file lokal yang dibaca ulang saat penyusunan).
- **REPORTED** — berasal dari laporan/dokumen internal kami (tidak diperiksa ulang ke sumber primer saat penyusunan).
- **INFERRED** — interpretasi/analisis internal.
- **UNKNOWN** — tidak diketahui / tidak ada buktinya di arsip kami.

---

## 1. Kompetisi (fakta make.fun)

| Item | Nilai | Label |
|---|---|---|
| Nama / slug | "Build the best token launch radar" / `token-radar-01` | VERIFIED (kit + API) |
| URL | https://make.fun/bounty/token-radar-01 | VERIFIED |
| Status | OPEN | VERIFIED (API, 29 Nov 2026 ±18:51 WIB) |
| Dibuka | 14 Nov 2026 10:00 UTC | VERIFIED (competition.yaml kit) |
| Deadline submission | 14 Des 2026 10:00 UTC = 17:00 WIB | VERIFIED (kit) |
| Aturan penggantian | **Force_Last** — submission baru menggantikan yang lama secara permanen; hanya yang terakhir dihitung | VERIFIED (kit + API) |
| Total hadiah | $1.325, hanya TOP 10 dibayar: #1 $1.000; #2–5 masing-masing $50; #6–10 masing-masing $25 | VERIFIED (kit competition.yaml) |
| Hasil final diumumkan | 29 Des 2026 05:10 WIB (result_due) | REPORTED (dokumen internal konsisten) |
| Ukuran lapangan (29 Nov 2026) | 39.403 submission total; 22.537 berperingkat; tumbuh ±550/hari | VERIFIED (API leaderboard) |

### Brief resmi (ringkasan isi kit, bukan interpretasi)
Peserta membangun "token launch radar": sebuah program + dashboard yang menilai protokol kripto pra-token (belum punya token yang diperdagangkan) dan memperkirakan valuasi wajarnya, menyaring kandidat, dan menyusun rencana farm/posisi yang memperhitungkan biaya. Entry diserahkan sebagai repositori kode (dossier) yang dijalankan/dinilai dari artefaknya. Batas teknis dan aturan lengkap ada di `competition.yaml` dan `RULES.md` kit resmi (dirujuk di EVIDENCE-INDEX; file kit tidak diubah).

### Mekanisme penilaian (fakta make.fun, dari kit + struktur API)
1. **Fase dev (berjalan):** setiap entry dinilai juri AI secara pairwise melawan entry lain; hasil diagregasi menjadi rating gaya Bradley–Terry yang ditampilkan sebagai win rate + interval kepercayaan (di API: `values.judge` dalam basis poin ×10000, `se`, interval 90%, wins/draws/losses, `provisional: true`).
2. **Fase final (setelah deadline):** saringan dev → shortlist → 3 ronde Swiss → "racing" di batas hadiah → **playoff 12 besar**. Entry playoff menempati peringkat di atas SEMUA entry non-playoff berapa pun rate-nya. Tie-break: head-to-head playoff, lalu dossier lebih kecil, lalu waktu penerimaan lebih awal.
3. Skor dev bersifat **provisional**; final dinilai ulang dari nol.

### Perubahan aturan
- Tidak ada perubahan aturan kompetisi yang tercatat di arsip kami selama kompetisi berjalan. **UNKNOWN** apakah penyelenggara pernah mengubah parameter penilaian di sisi server tanpa pemberitahuan.
- Yang berubah adalah konteks akun kami: status `can_submit` akun sempat `false` (kuota reputasi, 18 Nov 2026) dan terbaca `true` lagi pada 29 Nov 2026 16:01 WIB. Ini status akun, bukan perubahan aturan kompetisi. (REPORTED dari log internal; pembacaan 29 Nov VERIFIED saat itu.)

## 2. Posisi kami (ringkasan; detail di ENTRY-IDENTITY.csv)

- Entry aktif: **"Launch Radar" v2.1**, submission `01a1e8b6-4451-7366-9960-89a636c023ab`, akun @tommypattrik, disubmit 17 Nov 2026 15:53 WIB, commit `1a6e00b9cd6f319069c52875586b2dce509858c0`.
- Dev rate **94,8037%**, rekor **20-0-0**, SE ±0,91%, interval 90% **93,31–96,30%** — TIDAK BERUBAH sejak hari submit di semua snapshot yang tercatat (terlama: rank #223/16.980; terbaru 29 Nov 19:13 WIB: **#355/22.688** — penurunan murni karena lapangan tumbuh).
- Garis hadiah dev saat ini: TOP 50 = 95,8033%; TOP 10 (garis uang) = 96,2052%. Jarak kami: **1,00 pt ke TOP 50; 1,40 pt ke TOP 10; 1,72 pt ke TOP 5**. Tiga besar papan: 96,6767% (seri tiga entry).
- Kandidat perbaikan **v2.2** ada dan terbukti lebih baik dalam uji buta lokal (0,80–0,20), tetapi **tidak pernah disubmit**; kampanyenya ditutup oleh keputusan pemilik akun (Keputusan G2, 18 Nov 2026 22:25 WIB) — alasan penentu: bundle yang sah menuntut pelampiran transkrip parent chat utama secara utuh, yang residu privasi non-kredensialnya dinilai terlalu luas. Detail: MODEL-ARCHITECTURE.md §5 dan OPEN-HYPOTHESES.md.

## 3. Pemisahan fakta vs interpretasi

Fakta make.fun di dokumen ini berasal dari: file kit resmi kompetisi ini, respons API publik make.fun (submission + leaderboard), dan status CLI kit. Interpretasi internal (penyebab celah skor, proyeksi peringkat, hipotesis cacat dossier) selalu dilabeli INFERRED/REPORTED dan dikumpulkan di OPEN-HYPOTHESES.md serta JUDGE-FEEDBACK.md §3 — jangan dicampur dengan fakta server.

## 4. Pertanyaan yang diajukan ke ChatGPT

1. PERTAHANKAN keputusan G2 (v2.1 berdiri sampai final) atau BUKA kampanye pengganti — dengan syarat bukti minimum apa, mengingat Force_Last menghapus v2.1 permanen?
2. Jika membuka: bagaimana struktur sesi/bukti dibangun agar kegagalan privasi v2.2 tidak terulang, dan target realistisnya apa (lolos playoff vs TOP 10 vs #1)?
3. Jika mempertahankan: persiapan apa yang masih berguna dari sekarang untuk peluang v2.1 di heat final, tanpa menyentuh entry-nya?
