# CHECKSUMS — RULES.txt & competition.yaml (Token Radar, token-radar-01)

Dihitung: 29 Nov 2026 (sha256sum lokal, dijalankan oleh penyusun bagian 07–10).
Versi kit acuan: **kit-fresh-2026-11-18** — `harness@6cd2f7103e5cc31f28573f71a7e208d605616f58b034ff6d32bbc81b30d8d945 node v26.13.1` (dari kit.json; kit terbaru di workspace menurut AUDIT-B §1 — lebih baru dari kit 17 Nov `harness@178554e7…` dan kit lama `harness@dbc4af3…`).
Tanggal pemeriksaan terakhir atas kedua file: **29 Nov 2026** (perbandingan byte-per-byte paket vs kit, perintah `cmp` + `diff` + `sha256sum`).

## competition.yaml — IDENTIK

| Salinan | Path sumber | Ukuran | SHA-256 |
|---|---|---|---|
| Paket (disalin ke folder ini sebagai `competition.yaml`) | ~/workspace/makefun/token-radar-handover/github/competition.yaml | 62.929 byte | `86f07ff7bdbc8699f3afae270c3b4401a198395ec83db05e4109f4616165e188` |
| Kit | ~/workspace/makefun/kit-fresh-2026-11-18/token-radar-01-kit/competition.yaml | 62.929 byte | `86f07ff7bdbc8699f3afae270c3b4401a198395ec83db05e4109f4616165e188` |

Hasil `cmp`: tidak ada perbedaan — **byte-identik**.

## RULES.txt — BERBEDA (dilaporkan apa adanya, tidak diselaraskan)

| Salinan | Path sumber | Ukuran | Baris | SHA-256 |
|---|---|---|---|---|
| Paket (disalin ke folder ini sebagai `RULES.txt`) | ~/workspace/makefun/token-radar-handover/github/RULES.txt | 76.819 byte | 399 | `969cd1ed21d2d72cbe862ec4d5b5664337c0c5fc01d610efd64d06c1c5bcb46d` |
| Kit (disalin ke folder ini sebagai `RULES-kit-fresh-2026-11-18.txt`) | ~/workspace/makefun/kit-fresh-2026-11-18/token-radar-01-kit/RULES.txt | 91.340 byte | 414 | `75c3873a00fd36cb95ed092dcdc8a2cfee59c122c21690fc834b3c979f47dbbc` |

Hasil `cmp`: berbeda mulai char 36, baris 3. `diff` total: 73 baris berbeda. Salinan KIT lebih panjang dan lebih ketat, antara lain:
1. Kit menambahkan pemberitahuan di kepala file: transcript checks telah berubah sejak rules ditulis; entry dinilai dengan checks yang berlaku saat diperiksa; checks terkini ada di file ini di bawah "## The transcript gate" dan di https://make.fun/api/competitions/token-radar-01/requirements.
2. Kit menambahkan paragraf side market (betting) — tidak relevan ke entry, tidak ada di salinan paket.
3. Kit mengganti flag `--env-file` menjadi `--dotenv` pada perintah secrets, dan menambah OPENROUTER_API_KEY ke daftar provider keys.
4. Kit memperketat langkah starter: sesi agen harus dimulai pada/setelah pembukaan kompetisi.
5. **Paling material untuk transcript gate** — teks bundle di kit menyatakan: lima field wajib dideklarasikan (harness, versi, provider, model, effort) untuk entry yang diterima sejak 17 Nov 2026 00:00 UTC; bundle **tidak menulis bundle** selama satu pun hilang, dan **tidak menulis bundle sampai `--system-prompt <file>` memberikan system prompt**; entry yang diterima sejak 18 Nov 2026 12:00 UTC tanpa system prompt **ditolak**. Salinan paket belum memuat ketentuan system-prompt ini (di salinan paket, ketiadaan system prompt hanya memicu peringatan).
6. Kedua salinan memuat bagian ekor yang sama secara substansi: "## The payout curve" (paket baris 316 / kit baris 327), "## The escrow" (330/341), "## Claims and holds" (361/372), "## The harness" (paket baris 393). **RULES.txt di folder ini UTUH sampai baris terakhir (bagian 7 tidak tertinggal)** — terverifikasi dari ekor file: ditutup oleh bagian "## The harness" tentang harness-src.tar.gz dan definisi harness_version.

Implikasi yang harus dinilai ChatGPT sendiri: check lokal 29 Nov dijalankan dengan binary kit-fresh-2026-11-18, jadi teks kit adalah teks yang mengiringi pemeriksa yang benar-benar dipakai; salinan paket adalah teks rules sebagaimana tersalin saat paket handover dibangun (29 Nov 13:00 WIB). Keduanya disertakan utuh di folder ini agar perbedaan ini dapat diperiksa langsung, bukan ditengahi oleh Muse Utama.
