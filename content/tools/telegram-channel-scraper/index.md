---
title: "Telegram Channel Scraper - Public Posts, Views & Links"
date: 2026-12-15T01:33:54.002Z
description: "Telegram channel scraper that exports public posts, view counts, links and channel info (title, bio, subscribers) from t.me public previews. No login needed."
slug: "telegram-channel-scraper"
keywords: ["telegram","channel","scraper"]
---

Telegram channel scraper that exports public posts, view counts, links and channel info (title, bio, subscribers) from t.me public previews. No login needed.

[在 Apify 上使用](https://apify.com/chun_yung_lo/telegram-channel-scraper) · [GitHub 原始碼](https://github.com/chunyunglo/telegram-channel-scraper)

## 價格

US$0.001 每次 post or result row returned. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入:

```json
{
  "channels": [
    "https://t.me/+abc123"
  ]
}
```

輸出:

```json
{
  "status": "invalid_input",
  "channel": "https://t.me/+abc123",
  "channelUrl": null,
  "channelTitle": null,
  "channelDescription": null,
  "channelSubscribers": null,
  "postId": null,
  "url": null,
  "date": null,
  "text": null,
  "views": null,
  "links": [],
  "mediaUrls": [],
  "hasPhoto": false,
  "hasVideo": false,
  "message": "Not a valid public channel. Use a username (5-32 letters, digits, underscores) or a t.me/username link; invite links are not supported"
}
```

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/huCgkgRuAlsagUTkm/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"channels":["https://t.me/+abc123"]}'
```
