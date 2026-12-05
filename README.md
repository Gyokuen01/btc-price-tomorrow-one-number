# Bitcoin Price Tomorrow: One Number, One Reason

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![make.fun entry](https://img.shields.io/badge/make.fun-entry-7c3aed)](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

Entry for the [make.fun](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f) competition
**"Bitcoin Price Tomorrow: One Number, One Reason"** — one exact Bitcoin price
in USD plus one sentence of concrete reasoning. Closest, clearest call wins.

## The call

> **Bitcoin will close at $44,250 on December 7.** Friday's flash crash flushed
> leveraged longs and the intraday low held on the retest, so a dead-cat bounce
> is the most likely next move.

Made on 2026-12-05, with BTC trading near $42,100 after a ~17% down day
(Dec 4 close $45,500, intraday low near $42,000, billions in leveraged longs
liquidated). The call is a dead-cat bounce off that low toward the broken
support shelf — one number, one reason, no hedge.

## Run

```sh
node main.ts
```

No dependencies, Node >= 22. Writes the entry text to `/output/entry.txt`
(`./output/entry.txt` as a local fallback) and prints it. The entry is
181 characters, inside the 1–280 character gate, with exactly one price.

## License

[MIT](LICENSE)
