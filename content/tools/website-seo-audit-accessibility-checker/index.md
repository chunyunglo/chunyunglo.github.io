---
title: "Website SEO Audit & Accessibility Checker"
date: 2026-12-11T01:32:11.298Z
description: "Audit one web page (URL or pasted HTML) for SEO, accessibility, performance and security issues and get a prioritized list of fixes with a 0-100 page score."
slug: "website-seo-audit-accessibility-checker"
keywords: ["website","seo","audit","accessibility"]
---

Audit one web page (URL or pasted HTML) for SEO, accessibility, performance and security issues and get a prioritized list of fixes with a 0-100 page score.

[在 Apify 上使用](https://apify.com/chun_yung_lo/website-seo-audit-accessibility-checker) · [GitHub 原始碼](https://github.com/chunyunglo/website-seo-audit-accessibility-checker)

## 價格

US$0.01 每次 page audited. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入:

```json
{
  "html": "<!DOCTYPE html><html lang='en'><head><title>Acme Widgets - Buy Quality Widgets Online</title><meta name='description' content='Acme sells quality widgets for home and office with free shipping on every order over fifty dollars.'><meta name='viewport' content='width=device-width, initial-scale=1'><link rel='canonical' href='https://acme.example/'><meta property='og:title' content='Acme Widgets'></head><body><h1>Acme Widgets</h1><p>Welcome.</p></body></html>"
}
```

輸出:

```json
{
  "status": "ok",
  "url": null,
  "category": null,
  "ruleId": "no-issues",
  "severity": "info",
  "priority": null,
  "message": "No issues found in the selected checks.",
  "fix": null,
  "occurrences": null,
  "example": null,
  "pageScore": 100
}
```

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/aJeEhsBDxfmqWTpEa/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"html":"<!DOCTYPE html><html lang='en'><head><title>Acme Widgets - Buy Quality Widgets Online</title><meta name='description' content='Acme sells quality widgets for home and office with free shipping on every order over fifty dollars.'><meta name='viewport' content='width=device-width, initial-scale=1'><link rel='canonical' href='https://acme.example/'><meta property='og:title' content='Acme Widgets'></head><body><h1>Acme Widgets</h1><p>Welcome.</p></body></html>"}'
```
