# TOKEN RADAR — JUDGE FEEDBACK (apa yang benar-benar tersedia)

## 1. Yang diberikan server untuk entry v2.1 (VERIFIED — API submission, ditarik ulang 29 Nov 2026)

```json
"values": { "judge": 948037 },
"scores": { "judge": {
  "win_rate_micro": 948037, "win_rate": 0.948037,
  "se": 0.0091,
  "interval90": [0.933107, 0.963],
  "wins": 20, "draws": 0, "losses": 0,
  "matches": 20, "games": 20,
  "finalist": false, "provisional": true,
  "win_rate_raw": 0.948037, "interval95": [0.9168, 0.9793]
} },
"stage": "finished", "gate": { "valid": 1 }
```

- Dev rate 94,8037%, rekor 20-0-0 dari 20 match, SE ±0,91 pt, interval 90% [93,3107% ; 96,3000%], interval 95% [91,68% ; 97,93%].
- `finalist: false`, `provisional: true` — penilaian final belum terjadi; final dinilai ulang dari nol setelah deadline 14 Des 2026.
- Rank dev bergerak hanya karena lapangan tumbuh: #123/12.020 (18 Nov) → #223/16.980 → #355/22.688 (29 Nov 19:13 WIB). Rate tidak pernah berubah.

## 2. Alasan juri per pertandingan: TIDAK TERSEDIA (VERIFIED ketidakadaannya)

- Berbeda dengan seri news-image (yang API-nya memuat alasan teks per match), objek skor Token Radar di API **tidak memuat alasan per match, tidak memuat identitas lawan, dan tidak memuat margin per match**.
- Endpoint hindsight resmi untuk submission ini (ditarik 29 Nov 2026): `records: []`, `verdicts: []`, state null — penyelenggara belum mengeluarkan vonis/catatan apa pun; banding tidak tersedia ("no verdict yet").
- Konsekuensi jujur: **kami tidak tahu alasan server atas satu pun dari 20 kemenangan v2.1**, dan tidak ada kelemahan yang pernah disebutkan juri server untuk entry ini. Setiap pernyataan tentang "mengapa juri menilai demikian" di dokumen kami adalah inferensi dari rubrik kit + replika lokal, BUKAN umpan balik server.

## 3. Yang diketahui tentang cara juri menilai (campuran — label per baris)

- (VERIFIED dari data papan) Agregasi bersifat rating Bradley–Terry: rekor mentah 20-0-0 dimiliki 1.483 entry (snapshot 17 Nov), jadi yang membedakan peringkat adalah margin kemenangan + kekuatan lawan yang dikalahkan, bukan rekor.
- (VERIFIED dari kit) Rubrik penilaian dossier mencakup kualitas/kalibrasi model, kejujuran angka bukti, kelengkapan pengungkapan metode, dan keterbacaan dashboard — teks rubrik persisnya ada di file kit (EVIDENCE-INDEX).
- (REPORTED — reviewer buta LOKAL kami, ronde 3, meniru rubrik resmi; ini BUKAN juri server) Tiga cacat v2.1 yang dinamai eksplisit: (i) label "target 80%" vs cakupan terukur 78,4%; (ii) aturan keluarga kecil tidak diungkap (115 dari 204 baris dihargai kurva global tanpa penjelasan); (iii) scatter plot bukti 100% di bawah lipatan screenshot detail. Pada uji buta yang sama, kriteria farm justru dimenangkan tipis oleh v2.1 atas v2.2.
- (INFERRED) Judul-judul entry papan atas ("v4") secara terbuka mengiklankan resep yang konvergen: suku nilai yang difit + diuji held-out dua kali, odds rekor peer, strip integritas, verdict farm berbiaya. Ini terbaca dari judul publik di leaderboard — bukan dari sumber internal pesaing (sumber pesaing ditahan server, `source_withheld: true`).

## 4. Dev vs final (VERIFIED mekanismenya dari kit)

Dev rate TIDAK dibawa ke final. Setelah deadline: saringan berdasarkan interval dev → shortlist → 3 ronde Swiss → racing di batas hadiah → playoff 12 besar; entry playoff peringkatnya di atas semua non-playoff tanpa memandang rate. Tie-break: head-to-head playoff → dossier lebih kecil → penerimaan lebih awal. Karena itu ambang strategis yang sebenarnya adalah **lolos saringan + masuk 12 besar playoff**, bukan rank dev hari ini.

## 5. Batasan data (dinyatakan, bukan ditebak)

- Dossier/sumber entry pesaing: ditahan server (`source_withheld: true`) — simulasi head-to-head melawan field saat ini TIDAK MUNGKIN dilakukan.
- Alasan per match juri server: tidak diterbitkan untuk kompetisi ini (lihat §2).
- Probabilitas skenario submit pengganti: TIDAK dapat dikuantifikasi dari bukti yang ada (satu-satunya bukti arah adalah uji buta lokal n=2 panggilan, 1 reviewer, 1 pasangan lawan).
