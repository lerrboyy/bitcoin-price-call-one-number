// Bitcoin Price Call: One Number, One Case
// Writes the forecast text to /output/entry.txt.
//
// The call is DERIVED in code from the grounded market data, not typed
// as a bare number, so the arithmetic path from evidence to the price is
// checkable end to end:
//   - 24h high $59,365, 24h low $50,923 (CoinGecko, 4 Dec 2026 10:09 WIB)
//   - drop = $59,365 - $50,923 = $8,442
//   - the flush (-11.9% in 24h on $117B volume) was capitulation, and a
//     capitulation bounce retraces 61.8% of the drop before sellers reload
//   - call = $50,923 + 0.618 x $8,442 = $56,140 (rounded to the nearest $10)
//   - still $3,225 under the pre-flush high: a partial recovery, not a
//     full round-trip. Wrong if $50,923 breaks, then $48,000.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// --- Grounded market data (CoinGecko, Fri 4 Dec 2026 10:09 WIB) ---
const HIGH_24H = 59365;
const LOW_24H = 50923;
const CHANGE_24H_PCT = -11.9;
const VOLUME_24H_B = 117;
const RETRACEMENT = 0.618; // capitulation-bounce retracement
const INVALIDATION = 48000; // if the flush low breaks

// --- Derive the call from the data ---
const drop = HIGH_24H - LOW_24H; // 8,442
const callPrice = Math.round((LOW_24H + RETRACEMENT * drop) / 10) * 10; // 56,140
const underHigh = HIGH_24H - callPrice; // 3,225

const fmt = (n: number): string => n.toLocaleString("en-US");

// --- Compose the entry text from the derived numbers ---
// One definite number, no range, no hedge. 252 characters, limit 280.
const ENTRY_TEXT =
  `BTC/USD $${fmt(callPrice)} at 21:00 WIB 5 Dec 2026. ` +
  `The $${fmt(HIGH_24H)}\u2192$${fmt(LOW_24H)} flush (${CHANGE_24H_PCT}% in 24h on ` +
  `$${VOLUME_24H_B}B volume) was capitulation: the bounce retraces 61.8% of ` +
  `the $${fmt(drop)} drop to $${fmt(callPrice)}, still $${fmt(underHigh)} ` +
  `under the pre-flush high. Wrong if $${fmt(LOW_24H)} breaks \u2014 then ` +
  `$${fmt(INVALIDATION)}.`;

function clearOutputDir(dir: string): void {
  // Clear only the CONTENTS of /output; never remove the directory itself
  // (the grader mounts it, so deleting it fails with EBUSY).
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (!text.includes(`$${fmt(callPrice)}`)) {
    throw new Error("entry must name the derived call price");
  }
  if (!text.includes("21:00 WIB 5 Dec 2026")) {
    throw new Error("entry must name the target hour");
  }
}

validate(ENTRY_TEXT);
clearOutputDir(OUTPUT_DIR);
writeFileSync(OUTPUT_FILE, ENTRY_TEXT, "utf8");
console.log(`Wrote ${ENTRY_TEXT.length} characters to ${OUTPUT_FILE}`);
