---
title: "Sharpe Ratio Calculator (Drawdown, Sortino, Kelly)"
date: 2026-12-11T01:26:44.676Z
description: "Sharpe ratio calculator and max drawdown calculator. Paste periodic returns or prices and get Sharpe, Sortino, Calmar, CAGR, volatility, max drawdown, win rate and Kelly criterion in one call."
slug: "sharpe-ratio-calculator"
keywords: ["sharpe","ratio","calculator"]
---

Sharpe ratio calculator and max drawdown calculator. Paste periodic returns or prices and get Sharpe, Sortino, Calmar, CAGR, volatility, max drawdown, win rate and Kelly criterion in one call.

[Run it on Apify](https://apify.com/chun_yung_lo/sharpe-ratio-calculator) · [Source on GitHub](https://github.com/chunyunglo/sharpe-ratio-calculator)

## Pricing

US$0.002 per metrics calculated. Billed per use through your Apify account; new accounts get free monthly credit.

## Example

Input:

```json
{
  "series": [
    100,
    120,
    90,
    108
  ],
  "seriesType": "prices"
}
```

Output:

```json
{
  "status": "ok",
  "observations": 3,
  "totalReturn": 0.08,
  "cagr": 641.089342,
  "averageReturn": 0.05,
  "annualizedVolatility": 4.124318,
  "sharpeRatio": 3.05505,
  "sortinoRatio": 5.499091,
  "maxDrawdown": 0.25,
  "calmarRatio": 2564.357367,
  "winRate": 0.666667,
  "payoffRatio": 0.8,
  "kellyFraction": 0.25,
  "warnings": ""
}
```

## Use it from code (API)

```bash
curl -X POST "https://api.apify.com/v2/acts/D3FJlwwQgX6SXCqj5/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"series":[100,120,90,108],"seriesType":"prices"}'
```
