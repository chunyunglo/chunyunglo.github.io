---
title: "Shopify Store Email Extractor"
date: 2026-12-15T01:41:20.270Z
description: "Paste Shopify store URLs and get each store's public business emails, phone numbers, social links, ratings and currency. Flags non-Shopify sites."
slug: "shopify-store-email-extractor"
keywords: ["shopify","store","email","extractor"]
---

Paste Shopify store URLs and get each store's public business emails, phone numbers, social links, ratings and currency. Flags non-Shopify sites.

[Run it on Apify](https://apify.com/chun_yung_lo/shopify-store-email-extractor) · [Source on GitHub](https://github.com/chunyunglo/shopify-store-email-extractor)

## Pricing

US$0.004 per store analyzed. Billed per use through your Apify account; new accounts get free monthly credit.

## Example

Input:

```json
{
  "html": "<html lang='en'><head><title>Acme Socks</title><meta property='og:site_name' content='Acme Socks'><meta name='description' content='Funny socks.'><script>var Shopify = Shopify || {}; Shopify.shop = 'acme-socks.myshopify.com'; Shopify.currency = {\"active\":\"USD\",\"rate\":\"1.0\"};</script><link href='https://cdn.shopify.com/s/x.css' rel='stylesheet'></head><body><a href='mailto:info@acmesocks.com'>Email</a><a href='tel:+1-555-010-1234'>Call</a><a href='https://www.instagram.com/acmesocks/'>IG</a></body></html>",
  "pageUrl": "https://acmesocks.com"
}
```

Output:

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

## Use it from code (API)

```bash
curl -X POST "https://api.apify.com/v2/acts/AcUI2mStCJCHY1i1K/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"html":"<html lang='en'><head><title>Acme Socks</title><meta property='og:site_name' content='Acme Socks'><meta name='description' content='Funny socks.'><script>var Shopify = Shopify || {}; Shopify.shop = 'acme-socks.myshopify.com'; Shopify.currency = {\"active\":\"USD\",\"rate\":\"1.0\"};</script><link href='https://cdn.shopify.com/s/x.css' rel='stylesheet'></head><body><a href='mailto:info@acmesocks.com'>Email</a><a href='tel:+1-555-010-1234'>Call</a><a href='https://www.instagram.com/acmesocks/'>IG</a></body></html>","pageUrl":"https://acmesocks.com"}'
```
