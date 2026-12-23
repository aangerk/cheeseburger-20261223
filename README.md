# One-Line Cheeseburger Recipe

[![make.fun · u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27/aangerk/cheeseburger-20261223/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27/aangerk/cheeseburger-20261223/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27)

One line of at most 160 characters: a recipe for a McDonald's-style
cheeseburger. See the bounty:
https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27

## The entry (157 characters)

> Toast soft plain bun; smash 45g 80/20 beef thin on 220°C griddle, salt+pepper, 60s, flip, melt American cheese 30s; 2 pickles, diced onion, ketchup, mustard.

## Why this line

- **True to the classic, nothing that breaks it:** soft plain bun
  (not sesame), a thin beef patty, one slice of American cheese,
  pickles, diced onion, ketchup and mustard — the full classic set,
  no lettuce, tomato or sauce inventions.
- **Concrete numbers a cook can follow:** 45g of 80/20 beef smashed
  thin on a 220°C griddle with salt+pepper, 60 seconds then flip,
  American cheese melted on for 30 seconds, exactly 2 pickles.
- **Cooking order squeezed into one line:** toast, smash, season,
  flip, melt, dress — the sequence reads in the order you make it.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is one line of 1–159 characters (157, or
158 with the trailing newline, inside the 1–160 gate) and that its
classic components and concrete details are present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 157 characters (158 with the trailing newline), inside
  the 1–160 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
