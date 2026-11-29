# Reproduksi v2.2 — Output & Hash (29 Nov 2026)

**Metode yang dipakai: PAKAI ULANG output Audit B malam ini** (bukan run baru). Alasan: Audit B (29 Nov 21:03 WIB) sudah menjalankan program v2.2 dua kali dengan input snapshot yang sama persis dengan reproduksi v2.1 di Bagian 04, dan direktori outputnya (`/tmp/auditb-run1`, `/tmp/auditb-run2`) masih ada malam ini. Hash file-file itu **dihitung ulang malam ini (29 Nov ±21:21 WIB)** dan cocok dengan yang tercatat di `AUDIT-B-V22.md` §4 — jadi yang disalin ke folder ini adalah byte yang sama, bukan klaim dokumen lama.

## Asal-usul run (dari AUDIT-B-V22.md §4, REPORTED untuk perintahnya; hash-nya REPRODUCED)
- Perintah Audit B: `cd token-radar-v22-scratch && MAKEFUN_OUTPUT_DIR=/tmp/auditb-run{1,2} node main.ts --input <kit>/input`, Node v24.22.1, 29 Nov 21:03 WIB, kedua run exit 0, total ±1,0 detik.
- Input: snapshot kit yang sama, SHA-256 `42a71213519479f3a180cc5010cbbf6bd18a2447fa0ad29e4c5122b6c9184393`.
- Repo scratch tidak berubah oleh run itu maupun penyalinan ini: HEAD tetap `16bf39e41b8ac756b011ddd8f44cf3d5860c7544`, status bersih.

## Yang disimpan di folder ini
- `run1/board.json`, `run1/dossier.json`, `run1/data.js` — salinan dari `/tmp/auditb-run1/`.
- `run2/board.json`, `run2/dossier.json`, `run2/data.js` — salinan dari `/tmp/auditb-run2/`.
  (`data.js` ikut disalin karena objek `proof` yang dikutip `comparison-proof.md` hidup di dalamnya.)

## SHA-256 (dihitung ulang malam ini atas file /tmp asli, sebelum disalin)
| File | Run 1 | Run 2 | Ukuran |
|---|---|---|---|
| board.json | `23424ac4a70cc23b91722f5a1ea57408467f64ae10df1054e4234a7bc8ad7fd4` | `23424ac4a70cc23b91722f5a1ea57408467f64ae10df1054e4234a7bc8ad7fd4` | 264.687 byte |
| dossier.json | `e7c915adaa52e4abb6072a119b9d2a69c73790b5806053456759fb4b128cd6fc` | `e7c915adaa52e4abb6072a119b9d2a69c73790b5806053456759fb4b128cd6fc` | 1.392.887 byte |

- Run 1 = Run 2 byte-identik (hash sama; Audit B juga melaporkan `diff -rq` seluruh direktori output identik).
- dossier v2.2 (1.392.887 byte) berada di bawah cap dossier 1,5 MiB.
- v2.2 tidak punya artefak server — tidak pernah disubmit — jadi tidak ada hash server pembanding; yang terbukti hanya determinisme lokal dua run.
