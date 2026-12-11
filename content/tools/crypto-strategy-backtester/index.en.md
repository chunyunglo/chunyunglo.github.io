---
title: "Crypto Backtester: Trading Strategy & Sharpe Ratio"
date: 2026-12-10T01:32:44.882Z
description: "Backtest SMA-cross, momentum or buy-and-hold on a crypto price series you supply. Look-ahead-safe, fees included, returns drawdown, Sharpe, Probabilistic and Deflated Sharpe Ratio."
slug: "crypto-strategy-backtester"
keywords: ["crypto","strategy","backtester"]
---

Backtest SMA-cross, momentum or buy-and-hold on a crypto price series you supply. Look-ahead-safe, fees included, returns drawdown, Sharpe, Probabilistic and Deflated Sharpe Ratio.

[Run it on Apify](https://apify.com/chun_yung_lo/crypto-strategy-backtester) · [Source on GitHub](https://github.com/chunyunglo/crypto-strategy-backtester)

## Pricing

US$0.01 per backtest completed. Billed per use through your Apify account; new accounts get free monthly credit.

## Example

Input:

```json
{
  "prices": [
    100,
    110,
    121
  ],
  "strategy": "buyAndHold",
  "feeBps": 0
}
```

Output:

```json
{
  "status": "ok",
  "strategy": "buyAndHold",
  "periods": 2,
  "totalReturnPct": 21,
  "annualizedReturnPct": 128330558031338770,
  "annualizedVolatilityPct": null,
  "sharpeRatio": null,
  "maxDrawdownPct": 0,
  "trades": 1,
  "winRatePct": 100,
  "buyAndHoldReturnPct": 21,
  "probabilisticSharpeRatio": null,
  "deflatedSharpeRatio": null,
  "numTrials": 1,
  "verdict": "insufficient_data",
  "note": "Strategy returns have zero variance, so Sharpe ratios are not defined."
}
```

## Use it from code (API)

```bash
curl -X POST "https://api.apify.com/v2/acts/FOi5psdfhlrpGhKEM/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"prices":[100,110,121],"strategy":"buyAndHold","feeBps":0}'
```
