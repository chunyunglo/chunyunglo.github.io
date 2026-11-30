---
title: "Math & Statistics Calculator API for AI Agents"
date: 2026-11-30T05:57:18.004Z
description: "Exact arithmetic and statistics for AI agents and apps. Evaluate math expressions safely and get count, sum, mean, median, mode, variance and standard deviation for a list of numbers, so your LLM stops guessing the numbers."
slug: "math-statistics-calculator-api"
keywords: ["math","statistics","calculator","api"]
---

Exact arithmetic and statistics for AI agents and apps. Evaluate math expressions safely and get count, sum, mean, median, mode, variance and standard deviation for a list of numbers, so your LLM stops guessing the numbers.

[Run it on Apify](https://apify.com/chun_yung_lo/math-statistics-calculator-api) · [Source on GitHub](https://github.com/chunyunglo/math-statistics-calculator-api)

## Pricing

US$0.002 per calculation run. Billed per use through your Apify account; new accounts get free monthly credit.

## Example

Input:

```json
{
  "expressions": [
    "2+3*4"
  ]
}
```

Output:

```json
{
  "type": "expression",
  "expression": "2+3*4",
  "result": 14
}
```

## Use it from code (API)

```bash
curl -X POST "https://api.apify.com/v2/acts/axzkhcYBuNggX5xpz/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"expressions":["2+3*4"]}'
```
