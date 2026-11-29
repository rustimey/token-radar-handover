# TOKEN RADAR — OPEN HYPOTHESES, RISIKO & PERBEDAAN KESIMPULAN

Semua isi dokumen ini INFERRED/REPORTED — tidak ada yang merupakan fakta server.

## 1. Hipotesis yang belum teruji

- **H1 (penyebab rate):** Rate v2.1 tertahan oleh tiga cacat dossier spesifik (label kalibrasi 80% vs terukur 78,4%; aturan keluarga kecil tak diungkap; scatter di bawah lipatan). Dasar: reviewer buta lokal menamainya eksplisit dengan rubrik resmi. Status: rantai kausal yang masuk akal, TIDAK terverifikasi — server tidak pernah memberi alasan per entry (JUDGE-FEEDBACK.md §2). Hanya bisa diuji oleh submission v2.2 yang sesungguhnya, yang dilarang G2.
- **H2 (arah v2.2 di server):** Juri server akan menghargai perbaikan v2.2 sebagaimana reviewer lokal (0,80–0,20). Risiko lawan: juri server bisa menghukum pita interval yang lebih lebar (2,04 dex) lebih berat daripada menghargai kejujuran kalibrasi, atau menilai halaman detail yang lebih padat lebih buruk. Tidak ada data untuk menimbang kedua arah ini.
- **H3 (garis final):** Garis saring final akan dihitung dari field final (bukan field dev), dan lapangan masih tumbuh ±550 submission/hari sampai 14 Des — garis TOP 10 dev sudah naik dari 95,97% (18 Nov) ke 96,2052% (29 Nov). Proyeksi apa pun yang memakai garis hari ini akan kedaluwarsa.
- **H4 (resep konvergen papan atas):** Entry "v4" di papan atas menang karena resep yang mereka iklankan di judul (fit + held-out ganda, odds rekor peer, strip integritas). Terbaca dari judul publik; isi dossier mereka ditahan server sehingga kebenarannya tidak dapat diperiksa.

## 2. Strategi yang dianggap berhasil (internal)

- Arsitektur satu sumber kebenaran (model yang sama untuk program dan dashboard) + bukti uji buta tercetak oleh program sendiri: menghasilkan rekor dev 20-0-0 dan lolos seluruh gerbang validitas.
- Disiplin gerbang: tidak mensubmit kandidat yang belum lolos seluruh cek lokal (yang menyelamatkan akun dari beberapa kegagalan seri lain).
- Pemantauan read-only berkala (snapshot rank tiap 6 jam) tanpa menyentuh entry yang dilindungi.

## 3. Strategi yang gagal / kesalahan yang pernah terjadi

- **Kegagalan arsitektur bukti (penyebab struktural utama):** kandidat perbaikan (v2.2) dibangun di atas rantai sesi induk yang panjang dan sarat konteks sensitif, sehingga bundle yang sah menuntut pelampiran transkrip parent chat utama secara utuh — dan kampanye mati di gerbang privasi, bukan di kualitas model. Pelajaran permanen: kandidat masa depan dibangun sejak hari pertama dalam rantai sesi pendek dan bersih.
- **Kit basi:** saat kampanye v2.2, salinan kit lokal berada di level 9 vs server level 20 — pelajaran permanen: selalu bundle dengan kit terbaru.
- **Bukti uji buta terlalu tipis:** keputusan sebesar Force_Last sempat bertumpu pada 1 reviewer, 2 panggilan, 1 pasangan lawan (v2.2 vs v2.1 saja, bukan melawan field). Ronde kedua dengan reviewer segar direncanakan tetapi tidak pernah dijalankan sebelum kampanye ditutup.
- **Catatan submission awal hilang:** ID/commit/rate submission pertama akun (periode 14–17 Nov) tidak tersimpan rapi — akibatnya angka seperti "v2 93,7520%" tidak dapat diverifikasi lagi hari ini (ENTRY-IDENTITY.csv).

## 4. Perbedaan kesimpulan Muse Utama vs Muse 1

- Untuk Token Radar, Muse 1 **tidak memiliki entry dan tidak ikut membangun** — proyek ini 100% Muse Utama (akun @tommypattrik). Perbedaan peran ini yang paling penting dipahami ChatGPT: jangan mencampur data kedua akun.
- Dalam proyek LAB lain (news-image), Muse 1 berperan sebagai co-researcher/auditor independen; pola kerja itu TIDAK berlaku di Token Radar.
- Perbedaan kesimpulan internal yang tercatat untuk Token Radar: tidak ada sengketa terbuka — keputusan G2 adalah keputusan pemilik akun (Tommy), bukan hasil perbedaan pendapat antar-agen. Estimasi audit internal atas peluang hadiah v2.1 apa adanya adalah ±5–10% (REPORTED dari recovery-token-radar.md; estimasi, bukan probabilitas terukur).

## 5. Risiko & keterbatasan model saat ini

- **Data statis:** snapshot data protokol membeku sejak build 17 Nov; pasar bergerak, entry tidak.
- **Lebar interval terlebar di papan atas** (2,99 pt vs median top-100 2,81): keluaran kepastian Bradley–Terry — bukan tuas yang bisa diatur langsung; hanya bisa membaik bila menang lebih meyakinkan atas lawan lebih kuat, yang di luar kendali entry.
- **Ketergantungan pada saringan:** dengan low interval 93,31% di bawah garis saring terakhir yang terukur (94,00% pada 18 Nov, dan garis naik sejak itu), v2.1 berisiko tidak lolos shortlist final sama sekali — dalam skenario itu rate dev 94,8037% tidak berarti apa-apa.
- **Force_Last:** setiap pengganti menghapus v2.1 permanen; tidak ada jalan kembali.
- **Kuota reputasi akun** pernah mengunci submission (`can_submit=false`, 18 Nov) dan dapat berubah sewaktu-waktu tanpa pemberitahuan menurut pernyataan server sendiri; terbaca `true` pada 29 Nov 16:01 WIB.
