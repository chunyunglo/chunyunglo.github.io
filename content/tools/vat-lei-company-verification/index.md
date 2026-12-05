---
title: "Company Verification, VAT (VIES) & LEI (GLEIF) Checker"
date: 2026-12-05T01:28:31.460Z
description: "Verify companies before doing business. Validate EU VAT numbers against VIES, look up LEI records in GLEIF, or search companies by name. Batch up to 50 checks per call, with a status field on every row."
slug: "vat-lei-company-verification"
keywords: ["vat","lei","company","verification"]
---

Verify companies before doing business. Validate EU VAT numbers against VIES, look up LEI records in GLEIF, or search companies by name. Batch up to 50 checks per call, with a status field on every row.

[在 Apify 上使用](https://apify.com/chun_yung_lo/vat-lei-company-verification) · [GitHub 原始碼](https://github.com/chunyunglo/vat-lei-company-verification)

## 價格

US$0.002 每次 entity checked. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入:

```json
{
  "vatNumbers": [
    "DE136695976"
  ],
  "checkOnline": false
}
```

輸出:

```json
{
  "type": "vat",
  "query": "DE136695976",
  "status": "ok",
  "formatValid": true,
  "valid": null,
  "countryCode": "DE",
  "vatNumber": "136695976",
  "lei": null,
  "name": null,
  "address": null,
  "jurisdiction": null,
  "entityStatus": null,
  "registrationStatus": null,
  "nextRenewalDate": null,
  "registrationNumber": null,
  "requestDate": null,
  "source": "offline-format-check",
  "message": "Format only; set checkOnline=true to verify with VIES"
}
```

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/wdsw3JTm2eks8ukbN/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"vatNumbers":["DE136695976"],"checkOnline":false}'
```
