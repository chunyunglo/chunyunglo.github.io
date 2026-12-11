---
title: "JSON to CSV Converter & Markdown Table Generator"
date: 2026-11-28T01:07:29.746Z
description: "Convert JSON to CSV, CSV to JSON, and either one to a GitHub-style Markdown table. Flattens nested JSON into dot-notation columns and validates JSON or CSV with line-level error messages."
slug: "json-csv-markdown-converter"
keywords: ["json","csv","markdown","converter"]
---

Convert JSON to CSV, CSV to JSON, and either one to a GitHub-style Markdown table. Flattens nested JSON into dot-notation columns and validates JSON or CSV with line-level error messages.

[Run it on Apify](https://apify.com/chun_yung_lo/json-csv-markdown-converter) · [Source on GitHub](https://github.com/chunyunglo/json-csv-markdown-converter)

## Pricing

US$0.0015 per conversion or validation. Billed per use through your Apify account; new accounts get free monthly credit.

## Example

Input:

```json
{
  "data": "[{\"name\":\"Alice\",\"age\":30},{\"name\":\"Bob\",\"age\":25}]",
  "outputFormat": "csv"
}
```

Output:

```json
{
  "inputFormat": "json",
  "outputFormat": "csv",
  "valid": true,
  "rowCount": 2,
  "columns": [
    "name",
    "age"
  ],
  "error": "",
  "output": "name,age\nAlice,30\nBob,25"
}
```

## Use it from code (API)

```bash
curl -X POST "https://api.apify.com/v2/acts/sDCn2i0paKV2SdwfC/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"data":"[{\"name\":\"Alice\",\"age\":30},{\"name\":\"Bob\",\"age\":25}]","outputFormat":"csv"}'
```
