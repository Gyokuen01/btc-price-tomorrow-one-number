// Bitcoin Price Tomorrow: One Number, One Reason
// make.fun competition: u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
//
// The entry is one exact Bitcoin price in USD for the Binance BTC/USDT daily
// close at 00:00 UTC on 2026-12-07 (the day after the entry deadline), plus
// one sentence of concrete reasoning. Nothing else is scored.
//
// The call (made 2026-12-05, BTC ~$42,100 after a -17% day):
//   $44,250 — a dead-cat bounce off the flash-crash low.
//   Friday's crash flushed leveraged longs and the intraday low held on the
//   retest, so a bounce toward the broken support shelf is the most likely
//   next move before sellers reload.
//
// Usage:  node main.ts        (Node >= 22, no dependencies)
// Output: /output/entry.txt  (also ./output/entry.txt when run locally)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PRICE_USD = 44_250;

const REASON =
  "Friday's flash crash flushed leveraged longs and the intraday low held on the retest, so a dead-cat bounce is the most likely next move.";

const ENTRY = `Bitcoin will close at $${PRICE_USD.toLocaleString("en-US")} on December 7. ${REASON}`;

function main(): void {
  // Gate: entry must be 1-280 UTF-8 characters, one exact price, one reason.
  if (ENTRY.length < 1 || ENTRY.length > 280) {
    throw new Error(`entry is ${ENTRY.length} chars, must be 1-280`);
  }
  const dollarAmounts = ENTRY.match(/\$\d[\d,]*/g) ?? [];
  if (dollarAmounts.length !== 1) {
    throw new Error(`entry must contain exactly one price, found ${dollarAmounts.length}`);
  }

  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  const fallback = resolve(dirname(fileURLToPath(import.meta.url)), "output", "entry.txt");
  let target = outPath;
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, ENTRY + "\n", "utf8");
  } catch {
    // Local runs without write access to /output fall back to ./output.
    mkdirSync(dirname(fallback), { recursive: true });
    writeFileSync(fallback, ENTRY + "\n", "utf8");
    target = fallback;
  }
  console.log(`Wrote ${ENTRY.length} chars to ${target}`);
  console.log(ENTRY);
}

main();
