---
title: "歷史色彩查詢（Historical Color Palette Lookup）"
date: 2026-12-12T01:29:13.662Z
description: "查詢羅馬、日本、維京、攝政時期、維多利亞時期、伊斯蘭等時代的歷史色名、色碼與背景脈絡。可依名稱、關鍵字或最接近的色碼搜尋。"
slug: "historical-color-palette-lookup"
keywords: ["historical","color","palette","lookup"]
---

查詢羅馬、日本、維京、攝政時期、維多利亞時期、伊斯蘭等時代的歷史色名、色碼與背景脈絡。可依名稱、關鍵字或最接近的色碼搜尋。

[在 Apify 上使用](https://apify.com/chun_yung_lo/historical-color-palette-lookup) · [GitHub 原始碼](https://github.com/chunyunglo/historical-color-palette-lookup)

## 價格

US$0.002 每次 colour lookup. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入：

```json
{
  "query": "Tyrian purple",
  "limit": 1
}
```

輸出：

```json
{
  "status": "ok",
  "query": "Tyrian purple",
  "name": "Tyrian purple",
  "nameNative": null,
  "hex": "#66023C",
  "rgb": "rgb(102, 2, 60)",
  "culture": "ancient-rome",
  "period": "Antiquity (Roman and Phoenician)",
  "material": "Murex sea-snail dye",
  "context": "Costly reddish purple reserved for emperors and senators.",
  "matchType": "name",
  "distance": null
}
```

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/EcC3e4o9aXJ7NJgJd/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"query":"Tyrian purple","limit":1}'
```
