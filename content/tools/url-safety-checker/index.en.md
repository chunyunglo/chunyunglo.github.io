---
title: "URL Safety Checker (Phishing Link Scanner)"
date: 2026-12-13T01:27:39.075Z
description: "Check up to 100 URLs per call for phishing and malware warning signs such as lookalike brand domains, IP hosts, punycode, shorteners and risky TLDs. Returns a risk score and verdict per URL. Offline heuristics, no API key."
slug: "url-safety-checker"
keywords: ["url","safety","checker"]
---

Check up to 100 URLs per call for phishing and malware warning signs such as lookalike brand domains, IP hosts, punycode, shorteners and risky TLDs. Returns a risk score and verdict per URL. Offline heuristics, no API key.

[Run it on Apify](https://apify.com/chun_yung_lo/url-safety-checker) · [Source on GitHub](https://github.com/chunyunglo/url-safety-checker)

## Pricing

US$0.001 per url checked. Billed per use through your Apify account; new accounts get free monthly credit.

## Example

Input:

```json
{
  "urls": [
    "https://www.google.com/search?q=cats"
  ]
}
```

Output:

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

## Use it from code (API)

```bash
curl -X POST "https://api.apify.com/v2/acts/Gz4eqTvAatVLhXu7k/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"urls":["https://www.google.com/search?q=cats"]}'
```
