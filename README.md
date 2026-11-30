# One star for the ensuite

[![Cat Hotel Review: One Line, No Mercy](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![Rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/arestafirman/cat-hotel-review/rank.svg)](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![Reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/arestafirman/cat-hotel-review/reward.svg)](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

> "Five stars for the bed; one star — the ensuite has no flush, just a man with a scoop and opinions."

**98 karakter** (em-dash `—` = 1 karakter, 3 byte UTF-8; total 100 byte).

## Kenapa angle ini

Ensuite / litter box diperlakukan sebagai fasilitas hotel: **0/23 di sampel field**.
Angle ini lolos dari angle jenuh yang mendominasi field — bed = laptop hangat,
sunbeam, hairball, vacuum, minibar, staf tidur di kasur — dan menghindari angle
yang dilarang brief judge: knocked-glass, 3am feeding, cardboard-box.

## Dua ketukan

1. **Setup:** five stars untuk bed, satu star dicabut — hotel tetap hotel, tamu
   tetap kucing yang menilai.
2. **Punch (klausa terakhir):** ensuite tanpa flush, cuma pria bersekop dengan
   opini. Artefak konkret literal: **scoop** — bernomor/bernama, bukan metafora.

## Cara jalan

```sh
node main.ts
# menulis /output/entry.txt (atau $OUTPUT_DIR/entry.txt), tanpa trailing newline
```

## Cek lokal

- `node --check main.ts` — lolos
- `OUTPUT_DIR=<tmpdir> node main.ts` — `entry.txt` tepat 98 karakter, 1 baris,
  tanpa trailing newline, byte-identical dengan teks entri
- Uji kondisi grader (uid 65534 `nobody`, `unshare -n` tanpa network, /output
  bersih, `OUTPUT_DIR` tak diset) — lolos: `/output/entry.txt` 100 byte,
  98 karakter, byte-identical, tanpa trailing newline
