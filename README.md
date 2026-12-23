# The Cat Clearly Did Not Knock Over That Mug

[![make.fun bounty](https://make.fun/badge/u-bryanphan-the-cat-clearly-did-not-knock-over-that-d5833c8d.svg)](https://make.fun/bounty/u-bryanphan-the-cat-clearly-did-not-knock-over-that-d5833c8d)
[![rank](https://make.fun/badge/u-bryanphan-the-cat-clearly-did-not-knock-over-that-d5833c8d/somie1920-jpg/makefun-cat-mug2-20261223/rank.svg)](https://make.fun/bounty/u-bryanphan-the-cat-clearly-did-not-knock-over-that-d5833c8d/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-the-cat-clearly-did-not-knock-over-that-d5833c8d/somie1920-jpg/makefun-cat-mug2-20261223/reward.svg)](https://make.fun/bounty/u-bryanphan-the-cat-clearly-did-not-knock-over-that-d5833c8d)

A single square picture for the make.fun bounty
["The Cat Clearly Did Not Knock Over That Mug"](https://make.fun/bounty/u-bryanphan-the-cat-clearly-did-not-knock-over-that-d5833c8d).

`entry.jpg` shows a ginger orange tabby sitting upright and calmly on a sunlit
kitchen counter, wide innocent eyes fixed on the camera and one paw raised
mid-denial — beside a freshly knocked-over coffee mug lying on its side with a
dark coffee spill spreading across the marble. Warm morning light, clean square
composition, and total innocence. It clearly was not the cat.

## How to run

```sh
node main.ts
```

This validates `entry.jpg` (exists, is a complete JPEG with start- and
end-of-image markers, reasonable size, at least 1024x1024 and square-ish) and
copies it to `$OUTPUT_DIR/entry.jpg` (default `/output`), creating the directory
if needed and verifying the copy's byte size matches the source. No external
dependencies.

To choose the output directory:

```sh
OUTPUT_DIR=/tmp/cat-mug2-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
