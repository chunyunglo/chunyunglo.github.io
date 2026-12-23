---
title: "Polymarket Scraper: Odds, Whale Trades & Leaderboard"
date: 2026-12-13T01:32:00.864Z
description: "Get live Polymarket market odds, large whale trades and trader leaderboards as clean JSON from Polymarket's free public APIs. No code needed, built for AI agents."
slug: "polymarket-scraper-odds-whale-trades"
keywords: ["polymarket","scraper","odds","whale"]
---

Get live Polymarket market odds, large whale trades and trader leaderboards as clean JSON from Polymarket's free public APIs. No code needed, built for AI agents.

[在 Apify 上使用](https://apify.com/chun_yung_lo/polymarket-scraper-odds-whale-trades) · [GitHub 原始碼](https://github.com/chunyunglo/polymarket-scraper-odds-whale-trades)

## 價格

US$0.005 每次 polymarket query. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入:

```json
{
  "mode": "marketOdds",
  "offlineData": [
    {
      "question": "Will it rain in Paris?",
      "slug": "rain-paris",
      "outcomes": "[\"Yes\",\"No\"]",
      "outcomePrices": "[\"0.62\",\"0.38\"]",
      "volumeNum": 1000.5,
      "liquidityNum": 50,
      "closed": false
    },
    {
      "question": "Will Bitcoin hit 200k?",
      "slug": "btc-200k",
      "outcomes": [
        "Yes",
        "No"
      ],
      "outcomePrices": [
        "0.1",
        "0.9"
      ],
      "volumeNum": 5000,
      "closed": false
    }
  ]
}
```

輸出:

```json
{
  "status": "ok",
  "question": "Will it rain in Paris?",
  "slug": "rain-paris",
  "url": "https://polymarket.com/market/rain-paris",
  "outcomes": [
    "Yes",
    "No"
  ],
  "prices": [
    0.62,
    0.38
  ],
  "leadingOutcome": "Yes",
  "leadingProbabilityPct": 62,
  "volumeUsd": 1000.5,
  "liquidityUsd": 50,
  "endDate": null,
  "closed": false
}
```

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/WwuzMAUXilBM2VG9G/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"mode":"marketOdds","offlineData":[{"question":"Will it rain in Paris?","slug":"rain-paris","outcomes":"[\"Yes\",\"No\"]","outcomePrices":"[\"0.62\",\"0.38\"]","volumeNum":1000.5,"liquidityNum":50,"closed":false},{"question":"Will Bitcoin hit 200k?","slug":"btc-200k","outcomes":["Yes","No"],"outcomePrices":["0.1","0.9"],"volumeNum":5000,"closed":false}]}'
```
