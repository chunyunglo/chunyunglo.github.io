---
title: "PChome Price Tracker: Taiwan Price Drop Alerts"
date: 2026-11-30T07:09:14.611Z
description: "Watch PChome 24h products for price drops, restocks and target prices, and get new listings for keywords. Schedule it and send the changed rows to email, Slack or a webhook. Built for people and AI agents (MCP)."
slug: "taiwan-price-drop-monitor"
keywords: ["taiwan","price","drop","monitor"]
---

Watch PChome 24h products for price drops, restocks and target prices, and get new listings for keywords. Schedule it and send the changed rows to email, Slack or a webhook. Built for people and AI agents (MCP).

[Run it on Apify](https://apify.com/chun_yung_lo/taiwan-price-drop-monitor)

## Pricing

US$0.003 per product or keyword checked. Billed per use through your Apify account; new accounts get free monthly credit.

## Example

Input:

```json
{
  "productUrls": [
    "https://24h.pchome.com.tw/prod/DYAQ0A-A900JNBL1"
  ],
  "watchKeywords": [
    "藍牙耳機"
  ],
  "targetPrice": 1500,
  "minDropPercent": 5,
  "watchName": "my-headphones"
}
```

Output:

```json
{
  "type": "product",
  "source": "pchome",
  "id": "DYAQ0A-A900JNBL1",
  "name": "Soundcore R60i NC 主動降噪真無線藍牙耳機",
  "url": "https://24h.pchome.com.tw/prod/DYAQ0A-A900JNBL1",
  "status": "ok",
  "price": 1490,
  "listPrice": 2300,
  "inStock": true,
  "previousPrice": 1690,
  "priceChange": -200,
  "priceChangePct": -11.83,
  "priceDropped": true,
  "backInStock": false,
  "belowTarget": true,
  "lowestSeenPrice": 1490,
  "isLowestSeen": true,
  "firstCheck": false,
  "changed": true,
  "currency": "TWD",
  "checkedAt": "2026-12-01T01:00:00+00:00"
}
```

## Use it from code (API)

```bash
curl -X POST "https://api.apify.com/v2/acts/vek92ahN6HEpTZ1eg/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"productUrls":["https://24h.pchome.com.tw/prod/DYAQ0A-A900JNBL1"],"watchKeywords":["藍牙耳機"],"targetPrice":1500,"minDropPercent":5,"watchName":"my-headphones"}'
```
