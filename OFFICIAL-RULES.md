# TOKEN RADAR — OFFICIAL RULES (dari kit resmi kompetisi)

Sumber: `competition.yaml` dan `RULES.txt` kit resmi token-radar-01 (file asli ikut
diunggah sebagai lampiran bukti — lihat EVIDENCE-INDEX). Label: VERIFIED dari kit,
kecuali dinyatakan lain. Ringkasan ini tidak menggantikan file asli.

## Identitas & jadwal
- Slug: `token-radar-01` — "Build the best token launch radar". URL: https://make.fun/bounty/token-radar-01
- Dibuka (sealed open, publik): 14 Nov 2026. Deadline submission: 14 Des 2026 10:00 UTC (17:00 WIB).
- Aturan penggantian: **Force_Last** — hanya submission terakhir yang dihitung; pengganti menghapus yang lama permanen.
- Hadiah $1.325, TOP 10 saja: #1 $1.000; #2–5 @ $50; #6–10 @ $25.
- Permintaan pemilik bounty (verbatim, 13 Nov 2026): "Best crypto airdrop aggregator (the code should build a web dashboard that tracks all the latest and available crypto airdrop coins to farm sorted by implied value incl how to farm it, it should be as dynamic as possible so running it will find future airdrops that don't even exist yet EARLY on)".

## Bentuk entry & batas teknis (gerbang scorer, `reference/gate.json`)
- Program `main.ts` — **Node 22, standard library only** — membaca snapshot tersegel di `/input/snapshot.json`, menulis `/output/board.json`, menulis data dashboard di samping halamannya, menyalin `dashboard/` dan `screenshots/` ke `/output`, dan menulis `/output/dossier.json` memakai `buildDossier` dari `vendor/makefun-board.ts` (salinan byte-for-byte milik scorer).
- Snapshot: data protokol DefiLlama yang dibekukan penyelenggara — **758 protokol** dengan TVL ≥ $5.000.000, **40 di watchlist** (lantai watchlist $50.000.000). Setiap protokol membawa tepat 10 field: slug, name, category, chains, tvl_usd, change_7d, mcap_usd, listed_at, gecko_id, symbol. Snapshot tidak berubah dan tidak diperbarui selama kompetisi.
- Gerbang tersegel (`scorer/score.ts`) memeriksa TUJUH baris: (1) file dashboard + aturan no-network; (2) baris board + slug protokol; (3) peringkat dan nilai tersirat (implied value); (4) cakupan watchlist; (5) langkah farm; (6) tiga screenshot; (7) dossier.
- Batas ukuran: ≤400 file dashboard dan ≤4 MiB total; board 100–4.000 baris; langkah farm 3–12 string per baris, masing-masing 20–600 karakter; implied value ≤ $100.000.000.000.000; 3 atau 4 screenshot, masing-masing ≤512 KiB, sisi panjang ≤1440, sisi pendek ≥800; dossier ≤1,5 MiB dan teks dossier ≤65.536 byte.

## Penilaian
- Juri: model "superbot" (reasoning_effort high, superbot-router) membaca DUA dossier sekaligus — screenshot masing-masing, lalu teks sumber dashboard (dibatasi 65.536 byte) — dan memilih radar yang lebih baik dengan margin 1–5 (verdict v2). Rubrik juri: lima kriteria terurut dari terpenting + aturan pasangan dekat (close-pair), diterbitkan kata-per-kata di RULES.txt kit.
- Peringkat dev: win rate dari pertandingan pairwise (rating gaya Bradley–Terry; di API tampil sebagai win_rate + interval kepercayaan, provisional).
- Kalibrasi: kit menyediakan empat dashboard rumah (anchor) berjenjang lemah→kuat (1-weak, 2-plain, 3-mid, 4-strong).
- Fase final: saringan dari rating tangga dev → Swiss atas shortlist → racing di batas hadiah → playoff penentu; 5 besar heat yang selesai ditahan hingga 60 menit untuk peninjauan finalis oleh tim make.fun.

## Perubahan aturan
- Tidak ada perubahan aturan yang tercatat selama kompetisi berjalan (arsip kami). Kit menyatakan bytes kompetisi tersegel sejak dibuka ("its bytes never change again").
- UNKNOWN: parameter internal router juri di sisi server (di luar yang diterbitkan kit).
