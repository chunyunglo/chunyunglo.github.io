---
title: "網址安全檢查：釣魚連結掃描（URL Safety Checker）"
date: 2026-12-13T01:27:39.075Z
description: "每次呼叫最多檢查 100 個網址，檢查仿冒品牌網域、IP 主機、punycode、短網址與高風險頂級網域等釣魚或惡意軟體跡象，並為每個網址回傳風險分數與判定。離線啟發式檢查，不需要 API 金鑰。"
slug: "url-safety-checker"
keywords: ["url","safety","checker"]
---

每次呼叫最多檢查 100 個網址，檢查仿冒品牌網域、IP 主機、punycode、短網址與高風險頂級網域等釣魚或惡意軟體跡象，並為每個網址回傳風險分數與判定。離線啟發式檢查，不需要 API 金鑰。

[在 Apify 上使用](https://apify.com/chun_yung_lo/url-safety-checker) · [GitHub 原始碼](https://github.com/chunyunglo/url-safety-checker)

## 價格

US$0.001 每次 url checked. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入：

```json
{
  "urls": [
    "https://www.google.com/search?q=cats"
  ]
}
```

輸出：

```json
{
  "url": "https://www.google.com/search?q=cats",
  "status": "ok",
  "verdict": "low_risk",
  "riskScore": 0,
  "signals": [],
  "summary": "No risk signals found (heuristic check, not a guarantee).",
  "host": "www.google.com",
  "registeredDomain": "google.com",
  "scheme": "https",
  "impersonates": "",
  "error": ""
}
```

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/Gz4eqTvAatVLhXu7k/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"urls":["https://www.google.com/search?q=cats"]}'
```
