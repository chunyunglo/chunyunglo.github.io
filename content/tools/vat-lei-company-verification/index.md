---
title: "歐盟增值稅號驗證與 LEI 公司查詢（VAT Number Validator & LEI Company Lookup）"
date: 2026-12-05T01:28:31.460Z
description: "在交易前驗證公司。對照 VIES 驗證歐盟增值稅號，在 GLEIF 查詢 LEI 紀錄，或依公司名稱搜尋。每次呼叫最多批次檢查 50 筆，每列都有狀態欄位。"
slug: "vat-lei-company-verification"
keywords: ["vat","lei","company","verification"]
---

在交易前驗證公司。對照 VIES 驗證歐盟增值稅號，在 GLEIF 查詢 LEI 紀錄，或依公司名稱搜尋。每次呼叫最多批次檢查 50 筆，每列都有狀態欄位。

[在 Apify 上使用](https://apify.com/chun_yung_lo/vat-lei-company-verification) · [GitHub 原始碼](https://github.com/chunyunglo/vat-lei-company-verification)

## 價格

US$0.002 每次 entity checked. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入：

```json
{
  "vatNumbers": [
    "DE136695976"
  ],
  "checkOnline": false
}
```

輸出：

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
