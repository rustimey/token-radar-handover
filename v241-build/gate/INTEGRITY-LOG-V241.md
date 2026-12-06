# Token Radar v2.4.1 — Log Integritas & Status Kuota
Untuk audit independen (Muse 1). Semua angka dapat diverifikasi ulang dari sumber yang disebut.

## Bundle (FREEZE — tidak diubah sejak dibuat)
- File: `bundle-v241.tar.gz`, 1.921.802 byte, dibuat 1 Des 2026 08:44 WIB
- SHA-256: `893a2662fd09e458a296d17b8cbe2be6064e04cadc63b7d4ff832c5a98805305`
- Verifikasi ulang SHA: 6 Des 2026 ±19:25 WIB — COCOK
- Repo: commit `88d917c141a865efcf65d613436627611e6ecbba`, working tree bersih (6 Des ±19:25 WIB)
- Kit check atas bundle: ok:true, failed:[] (file `gate-v241-check.json`, 1 Des 2026)
- Salinan handover GitHub `rustimey/token-radar-handover` folder `v241-build/`, HEAD `e5c74e824bdc1d5872b8e15fcf7aabf6a7266fa1` (baca-balik terverifikasi 1 Des 2026)

## Status kuota (server make.fun, endpoint /quota)
- `can_submit`: false pada seluruh 66 pengecekan sejak 1 Des 2026 08:49 WIB
- Cek terakhir terjadwal: 6 Des 2026 18:01 WIB — false
- Cek langsung agen utama: 6 Des 2026 ±19:25 WIB — false
- Angka kuota (tidak berubah): entries_made 5, entries_kept 4, sisa harian 5/5, hard limit sisa 36/40
- Alasan server: account reputation; penimbangan ulang berkala tanpa jadwal yang diumumkan; tidak ada tindakan akun yang dapat menaikkannya
- Interval pemantau: diperketat dari 2 jam menjadi 1 jam pada 6 Des 2026 ±19:35 WIB (perintah Strategic Integrator via Tommy)

## Kredensial API
- Kredensial aktif kedaluwarsa: 14 Des 2026 04:02:58 UTC = 11:02 WIB (sebelum deadline kompetisi 17:00 WIB)
- Rotasi dicoba 6 Des 2026 ±19:31 WIB: endpoint nonce membalas HTTP 429 (rate limit) — kredensial TIDAK berubah, tidak ada key baru terbit
- Percobaan ulang terjadwal malam ini juga (±21:35 WIB), satu kali percobaan, tanpa unduhan kit apa pun

## Entri yang berdiri (v2.3)
- Submission `01a22ac1-3edb-7402-9c23-d31f1aa4947b`, commit `ccf9867`
- Dev: 94,5458% [93,0094; 96,0822], 20-0-0, valid=1
- Rank 6 Des 19:13 WIB: #694 / 29.929; cutoff TOP 10 = 96,3636%, TOP 50 = 95,9650% (tarikan langsung 6 Des ±19:25 WIB)

## Aturan eksekusi tunggal
Begitu `can_submit` = true: pra-cek SHA + HEAD + kit check → submit SATU kali (judul "Launch Radar v2.4.1") → tarik status + dev grade → lapor bukti lengkap. Batas luar: 14 Des 2026 17:00 WIB.
