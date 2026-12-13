---
title: "URL Safety Checker (Phishing Link Scanner)"
date: 2026-12-13T01:27:39.075Z
description: "Check up to 100 URLs per call for phishing and malware warning signs such as lookalike brand domains, IP hosts, punycode, shorteners and risky TLDs. Returns a risk score and verdict per URL. Offline heuristics, no API key."
slug: "url-safety-checker"
keywords: ["url","safety","checker"]
---

Check up to 100 URLs per call for phishing and malware warning signs such as lookalike brand domains, IP hosts, punycode, shorteners and risky TLDs. Returns a risk score and verdict per URL. Offline heuristics, no API key.

[在 Apify 上使用](https://apify.com/chun_yung_lo/url-safety-checker) · [GitHub 原始碼](https://github.com/chunyunglo/url-safety-checker)

## 價格

US$0.001 每次 url checked. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入:

```json
{
  "urls": [
    "https://www.google.com/search?q=cats"
  ]
}
```

輸出:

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
