# Bitcoin Price Call: One Number, One Case

[![Bitcoin Price Call: One Number, One Case](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![Rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/lerrboyy/bitcoin-price-call-one-number/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![Reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/lerrboyy/bitcoin-price-call-one-number/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

A make.fun entry for [Bitcoin Price Call: One Number, One Case](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78) — one 280-character forecast: a specific BTC/USD price for 21:00 WIB 5 December 2026, plus the reasoning behind it.

## The call

**BTC/USD $56,140 at 21:00 WIB 5 Dec 2026.**

The $59,365→$50,923 flush (-11.9% in 24h on $117B volume) was capitulation: the bounce retraces 61.8% of the $8,442 drop to $56,140, still $3,225 under the pre-flush high. Wrong if $50,923 breaks — then $48,000.

## How it works

`main.ts` derives the call price arithmetically from grounded CoinGecko data (fetched 4 Dec 2026 10:09 WIB: 24h high $59,365, 24h low $50,923), composes the 252-character forecast, validates it (1–280 characters, names the price and the target hour), and writes it to `/output/entry.txt`. Deterministic — no network, no secrets, no randomness.

## Run

```sh
node main.ts
```

Output: `/output/entry.txt` (252 characters).
