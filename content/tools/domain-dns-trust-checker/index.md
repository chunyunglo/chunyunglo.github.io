---
title: "DNS Lookup & Domain Risk Checker (MX, SPF, DMARC)"
date: 2026-12-03T01:28:14.016Z
description: "Resolve A, AAAA, MX, NS, TXT, SPF, DMARC and CAA records for up to 25 domains and get a transparent 0-100 risk score with named reasons. Built for AI agents and automation."
slug: "domain-dns-trust-checker"
keywords: ["domain","dns","trust","checker"]
---

Resolve A, AAAA, MX, NS, TXT, SPF, DMARC and CAA records for up to 25 domains and get a transparent 0-100 risk score with named reasons. Built for AI agents and automation.

[在 Apify 上使用](https://apify.com/chun_yung_lo/domain-dns-trust-checker) · [GitHub 原始碼](https://github.com/chunyunglo/domain-dns-trust-checker)

## 價格

US$0.005 每次 domain batch checked. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入:

```json
{
  "domains": [
    "Example.COM"
  ],
  "checkDns": false
}
```

輸出:

```json
{
  "domain": "Example.COM",
  "normalizedDomain": "example.com",
  "status": "ok",
  "dnsChecked": false,
  "aRecords": [],
  "aaaaRecords": [],
  "mxRecords": [],
  "nsRecords": [],
  "hasSpf": null,
  "hasDmarc": null,
  "dmarcPolicy": null,
  "hasCaa": null,
  "riskScore": 0,
  "riskLevel": "low",
  "riskSignals": [],
  "summary": "Low risk (0/100): no risk signals found",
  "error": null
}
```

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/Ox5GtXD67dd6bN8t1/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"domains":["Example.COM"],"checkDns":false}'
```
