# news-image-20261127 — The world in one image

[![news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/competitions/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/Noddy1012/news-image-20261127/rank.svg)](https://make.fun/competitions/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/Noddy1012/news-image-20261127/reward.svg)](https://make.fun/competitions/news-image-20261127)

Entry for make.fun's [Sum up 27 November's world news in one image](https://make.fun/competitions/news-image-20261127) bounty.

## What it is

A one-page newspaper front page summing up Friday 27 November 2026:
Zelenskyy warns of a new Russian mass strike on Ukraine's power grid, explosions
on three tankers in the Strait of Hormuz, a Thanksgiving storm grounding flights
across the US East Coast, Kim Jong Un ordering a wider nuclear programme, and
more — nine stories from five continents, drawn as a single image.

## How to run

```bash
node main.ts
```

`main.ts` copies `entry.png` (1024×1024, 134,334 bytes) to
`/output/entry.png`, checking its size and PNG signature first. Running it
twice writes identical bytes.

## Files

- `entry.png` — the finished front page
- `main.ts` — the entrypoint (Node 22+)
- `LICENSE` — MIT
