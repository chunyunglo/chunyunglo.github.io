---
title: "Shopify Store Email Extractor"
date: 2026-12-15T01:41:20.270Z
description: "Paste Shopify store URLs and get each store's public business emails, phone numbers, social links, ratings and currency. Flags non-Shopify sites."
slug: "shopify-store-email-extractor"
keywords: ["shopify","store","email","extractor"]
---

Paste Shopify store URLs and get each store's public business emails, phone numbers, social links, ratings and currency. Flags non-Shopify sites.

[在 Apify 上使用](https://apify.com/chun_yung_lo/shopify-store-email-extractor) · [GitHub 原始碼](https://github.com/chunyunglo/shopify-store-email-extractor)

## 價格

US$0.004 每次 store analyzed. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入:

```json
{
  "html": "<html lang='en'><head><title>Acme Socks</title><meta property='og:site_name' content='Acme Socks'><meta name='description' content='Funny socks.'><script>var Shopify = Shopify || {}; Shopify.shop = 'acme-socks.myshopify.com'; Shopify.currency = {\"active\":\"USD\",\"rate\":\"1.0\"};</script><link href='https://cdn.shopify.com/s/x.css' rel='stylesheet'></head><body><a href='mailto:info@acmesocks.com'>Email</a><a href='tel:+1-555-010-1234'>Call</a><a href='https://www.instagram.com/acmesocks/'>IG</a></body></html>",
  "pageUrl": "https://acmesocks.com"
}
```

輸出:

```json
{
  "url": "https://acmesocks.com",
  "finalUrl": null,
  "status": "ok",
  "isShopify": true,
  "storeName": "Acme Socks",
  "description": "Funny socks.",
  "language": "en",
  "currency": "USD",
  "myshopifyDomain": "acme-socks.myshopify.com",
  "emails": [
    "info@acmesocks.com"
  ],
  "primaryEmail": "info@acmesocks.com",
  "emailCount": 1,
  "phones": [
    "+15550101234"
  ],
  "primaryPhone": "+15550101234",
  "contactPageUrl": null,
  "ratingValue": null,
  "reviewCount": null,
  "error": null,
  "instagram": "https://www.instagram.com/acmesocks/",
  "facebook": null,
  "tiktok": null,
  "twitter": null,
  "youtube": null,
  "pinterest": null,
  "linkedin": null
}
```

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/AcUI2mStCJCHY1i1K/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"html":"<html lang='en'><head><title>Acme Socks</title><meta property='og:site_name' content='Acme Socks'><meta name='description' content='Funny socks.'><script>var Shopify = Shopify || {}; Shopify.shop = 'acme-socks.myshopify.com'; Shopify.currency = {\"active\":\"USD\",\"rate\":\"1.0\"};</script><link href='https://cdn.shopify.com/s/x.css' rel='stylesheet'></head><body><a href='mailto:info@acmesocks.com'>Email</a><a href='tel:+1-555-010-1234'>Call</a><a href='https://www.instagram.com/acmesocks/'>IG</a></body></html>","pageUrl":"https://acmesocks.com"}'
```
