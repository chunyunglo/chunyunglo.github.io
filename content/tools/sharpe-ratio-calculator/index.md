---
title: "Sharpe Ratio Calculator (Drawdown, Sortino, Kelly)"
date: 2026-12-11T01:26:44.676Z
description: "Sharpe ratio calculator and max drawdown calculator. Paste periodic returns or prices and get Sharpe, Sortino, Calmar, CAGR, volatility, max drawdown, win rate and Kelly criterion in one call."
slug: "sharpe-ratio-calculator"
keywords: ["sharpe","ratio","calculator"]
---

Sharpe ratio calculator and max drawdown calculator. Paste periodic returns or prices and get Sharpe, Sortino, Calmar, CAGR, volatility, max drawdown, win rate and Kelly criterion in one call.

[在 Apify 上使用](https://apify.com/chun_yung_lo/sharpe-ratio-calculator) · [GitHub 原始碼](https://github.com/chunyunglo/sharpe-ratio-calculator)

## 價格

US$0.002 每次 metrics calculated. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入:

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

輸出:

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

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/D3FJlwwQgX6SXCqj5/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"series":[100,120,90,108],"seriesType":"prices"}'
```
