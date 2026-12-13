---
title: "Polymarket Scraper: Odds, Whale Trades & Leaderboard"
date: 2026-12-13T01:32:00.864Z
description: "Get live Polymarket market odds, large whale trades and trader leaderboards as clean JSON from Polymarket's free public APIs. No code needed, built for AI agents."
slug: "polymarket-scraper-odds-whale-trades"
keywords: ["polymarket","scraper","odds","whale"]
---

Get live Polymarket market odds, large whale trades and trader leaderboards as clean JSON from Polymarket's free public APIs. No code needed, built for AI agents.

[Run it on Apify](https://apify.com/chun_yung_lo/polymarket-scraper-odds-whale-trades) · [Source on GitHub](https://github.com/chunyunglo/polymarket-scraper-odds-whale-trades)

## Pricing

US$0.005 per polymarket query. Billed per use through your Apify account; new accounts get free monthly credit.

## Example

Input:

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

Output:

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

## Use it from code (API)

```bash
curl -X POST "https://api.apify.com/v2/acts/WwuzMAUXilBM2VG9G/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"mode":"marketOdds","offlineData":[{"question":"Will it rain in Paris?","slug":"rain-paris","outcomes":"[\"Yes\",\"No\"]","outcomePrices":"[\"0.62\",\"0.38\"]","volumeNum":1000.5,"liquidityNum":50,"closed":false},{"question":"Will Bitcoin hit 200k?","slug":"btc-200k","outcomes":["Yes","No"],"outcomePrices":["0.1","0.9"],"volumeNum":5000,"closed":false}]}'
```
