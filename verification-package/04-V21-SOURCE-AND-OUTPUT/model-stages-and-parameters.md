# Model v2.1 — Tahap Seleksi Peer, Parameter, Validasi, Batasan

Sumber: `dashboard/00-model.js` di folder `source/` paket ini (identik byte dengan repo v2.1 commit `1a6e00b`). Nomor baris merujuk file itu. Angka bertanda REPRODUCED dihitung ulang 29 Nov 2026 malam; sisanya dikutip dari source/dokumen paket.

## 1. Tahap seleksi peer — `tradedSet()` (baris 141–147)

```js
function tradedSet(snapshot) {
  return snapshot.protocols.filter(function (p) {
    if (p.mcap_usd === null || p.mcap_usd <= 0 || p.tvl_usd <= 0) return false;
    var r = p.mcap_usd / p.tvl_usd;
    return r >= 0.002 && r <= 500;
  });
}
```

Hitungan per tahap atas snapshot kit (`as_of` 2026-11-14, SHA-256 `42a71213…`), **dihitung ulang malam ini dengan skrip lokal yang mereplikasi filter di atas persis (REPRODUCED)**:

| Tahap | Jumlah |
|---|---|
| Seluruh protokol dalam snapshot | 758 |
| `mcap_usd` non-null | 144 |
| `mcap_usd` > 0 | 128 |
| Gugur karena `tvl_usd` ≤ 0 | 0 |
| Gugur karena rasio mcap/TVL di luar [0,002 … 500] (artefak pencatatan) | 3 |
| **Lolos `tradedSet()` — set peer untuk fit** | **125** |

## 2. Angka 125 vs 1.225
- **125** adalah jumlah peer hasil `tradedSet()` — terverifikasi tiga jalan: hitungan skrip di atas, field `proof.n = 125` pada output program kedua versi, dan teks mayoritas judge call di RAW-DATA.
- **1.225** muncul hanya di SATU teks reason judge call (match 2 vs anchor 4-strong, RAW-DATA.json) dan secara aritmetika mustahil: snapshot hanya memuat 758 protokol total. Itu kesalahan teks judge sendiri di dalam datanya, dipertahankan apa adanya di Bagian 03 paket — bukan angka model.

## 3. Rumus & parameter penting (dari source)
- Fit (OLS, `ols()` baris 72; `fitComps()` baris 88): `log10(mcap) = a + b·log10(TVL) + c·(change_7d/100) + d·log10(age_days + 30)`, fitur di `feats()` baris 57–60.
- Winsorisasi growth: `clampChange()` baris 56 — change_7d dijepit ke ±40%; null → 0.
- Umur: `ageDays()` baris 51–55; `listed_at` null → fallback 365 hari.
- Damping growth: koefisien c dikali λ ∈ {1; 0,5; 0,25} dan kontribusi growth ke satu harga dibatasi ±0,3 dex (`DAMP_CAP_DEX`, baris 152–153; `gTerm` di dalam `fitComps`).
- Shrinkage family: intercept per kategori digeser sebesar `n/(n+8) × mean residual` dan hanya bila n ≥ 4 (baris 104–107); residual band per family/tercile juga disusutkan ke band global dengan bobot `n/(n+8)` (`shrunk()`, baris 113–116).
- Clamp prediksi: kelipatan mcap/TVL hasil prediksi dijepit ke persentil 1–99 kelipatan set traded itu sendiri (`capLo`/`capHi`, baris 120; `predict()` baris 123–128).
- Interval (`band()`, baris 129–139): residual terpusat kuantil 10–90, dicampur antara family dan tercile TVL menurut jumlah anggota, fallback band global.
- Screening (`screenReason()`, baris 209 dst.): kategori Bridge/Canonical Bridge/Liquid Staking/Liquid Restaking/Restaked BTC/CEX, kata utuh wrapped/staked/staking pada nama, akhiran versi, awalan nama exchange; anggota watchlist tidak pernah disaring. Hasil pada snapshot ini: 204 baris dihargai, 138 disaring keluar (REPRODUCED dari stdout reproduksi).
- Farm & sizing (`farmPlan()` baris 269–294): `GAS_USD` per chain (baris 40–41; Ethereum $6,40, Base $0,12, Solana $0,03, default $0,60); posisi awal 0,025% TVL (`POSITION_PCT = 0.00025`), collar $250–$20.000 (`POSITION_MIN/MAX`), diskalakan conviction × risk × depth, hard cap $30.000 (`POSITION_HARD_CAP`); rencana 42 hari (`PLAN_DAYS`).

## 4. Validasi — `crossValidate()` (baris 181–207) & `selectConfig()` (baris 154–178)
- **Pembagian 5 fold:** deterministik dari hash slug — protokol traded masuk fold uji bila `fnv(slug) % 5 === f` (baris 185). Tidak ada acakan, tidak ada jam: fold yang sama di setiap run dan setiap mesin.
- **Train/test:** di tiap fold, fit hanya pada 4/5 traded set; 1/5 sisanya dihargai buta. Error, cakupan interval, dan lebar band dikumpulkan dari kelima fold (n = 125).
- **Argumen no-leakage:** (1) yang difit hanya protokol yang SUDAH ber-token (traded set) — protokol pra-token yang dihargai tidak pernah masuk fit mana pun; (2) di dalam fold, pemilihan damping λ dilakukan `selectConfig()` pada fold latih saja, lewat inner cross-validation sendiri (2 hashing × 5 fold, baris 158–171), dengan syarat kelayakan cakupan ≥ 0,74 dan seri 3% dimenangkan λ terbesar; (3) clamp persentil dan shrinkage dihitung dari fold latih, bukan dari data uji fold itu.
- **Angka proof** — dikutip persis dari `data.js` hasil reproduksi malam ini (REPRODUCED; objek `proof` yang sama dicetak dashboard):
  - v2.1: `medianErr = 3.6547647…` (dicetak ×3,65), `within2 = 0,328`, `coverage = 0,784` (78,4%), `baselineMedianErr = 4.8777771…` (baseline kelipatan-median naif ×4,88), `medWidth = 1,9098348…` dex, `folds = 5`, `n = 125`.
  - stdout program: `proof median error x3.65 over 125 traded`.

## 5. Batasan model & kondisi estimasi keliru
(Dari komentar header `00-model.js` baris 1–34 + RESEARCH-REPORT.md §4 paket handover.)
- Model menghargai protokol pra-token dari kelipatan protokol yang sudah ber-token: bila rezim pasar bergeser setelah tanggal snapshot (snapshot TERSEGEL, `as_of` 2026-11-14, tidak pernah diperbarui), seluruh harga mewarisi keadaan tanggal itu.
- Growth 7 hari adalah satu minggu yang bising — karena itu didamping dan dibatasi ±0,3 dex; protokol yang TVL-nya baru melonjak/anjlok tajam tetap bisa salah harga jauh dari nilai "wajarnya".
- Family berkomponen traded < 4 tidak mendapat pergeseran family sama sekali (dihargai kurva global) — di v2.1 aturan ini TIDAK diungkap di board (itulah salah satu perbaikan v2.2); 115 dari 204 baris terkena aturan ini.
- Protokol tanpa `listed_at` dianggap berumur 365 hari — umur sebenarnya bisa jauh berbeda dan menggeser harga lewat suku d·log10(age+30).
- Higiene rasio [0,002 … 500] membuang 3 protokol sebagai artefak; bila salah satunya ternyata sah, set fit kehilangan satu titik ekstrem.
- Interval adalah band residual historis (kuantil 10–90), bukan jaminan: cakupan terukur pada uji buta v2.1 adalah 78,4% terhadap label 80% yang dinyatakannya — ketidakkonsistenan label-vs-terukur ini FAKTA yang tercatat di board v2.1 sendiri.
- "Records no token" adalah catatan DefiLlama di dalam snapshot, bukan klaim tentang dunia: protokol bisa saja sudah ber-token di luar catatan itu (header baris 31–33).
- Keterbatasan eksternal: dossier pesaing ditahan server (`source_withheld: true`) sehingga model tidak pernah bisa diuji melawan field; alasan judge per match untuk v2.1 tersedia di RAW-DATA (Bagian 03), tetapi 39 dari 40 reason terpotong 600 karakter.
