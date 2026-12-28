---
title: "夏普比率計算機（回撤、索提諾、凱利）（Sharpe Ratio Calculator）"
date: 2026-12-11T01:26:44.676Z
description: "夏普比率與最大回撤計算機。貼上定期報酬或價格，一次取得夏普比率、索提諾比率、卡瑪比率、年化報酬（CAGR）、波動度、最大回撤、勝率與凱利準則。"
slug: "sharpe-ratio-calculator"
keywords: ["sharpe","ratio","calculator"]
---

夏普比率與最大回撤計算機。貼上定期報酬或價格，一次取得夏普比率、索提諾比率、卡瑪比率、年化報酬（CAGR）、波動度、最大回撤、勝率與凱利準則。

[在 Apify 上使用](https://apify.com/chun_yung_lo/sharpe-ratio-calculator) · [GitHub 原始碼](https://github.com/chunyunglo/sharpe-ratio-calculator)

## 價格

US$0.002 每次 metrics calculated. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入：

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

輸出：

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
