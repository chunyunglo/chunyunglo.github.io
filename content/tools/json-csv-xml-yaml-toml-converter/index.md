---
title: "JSON CSV XML YAML TOML Data Format Converter"
date: 2026-11-28T22:49:57.835Z
description: "Convert text between JSON, JSON Lines, CSV, XML, YAML and TOML in one call. Paste the data, pick the source and target format, get the converted text. Also works as an MCP tool for AI agents."
slug: "json-csv-xml-yaml-toml-converter"
keywords: ["json","csv","xml","yaml"]
---

Convert text between JSON, JSON Lines, CSV, XML, YAML and TOML in one call. Paste the data, pick the source and target format, get the converted text. Also works as an MCP tool for AI agents.

[在 Apify 上使用](https://apify.com/chun_yung_lo/json-csv-xml-yaml-toml-converter) · [GitHub 原始碼](https://github.com/chunyunglo/json-csv-xml-yaml-toml-converter)

## 價格

US$0.002 每次 data converted. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入:

```json
{
  "data": "[{\"name\":\"Ann\",\"age\":30},{\"name\":\"Bob\",\"age\":25}]",
  "fromFormat": "json",
  "toFormat": "csv"
}
```

輸出:

```json
{
  "output": "name,age\nAnn,30\nBob,25",
  "fromFormat": "json",
  "toFormat": "csv",
  "records": 2,
  "characters": 22
}
```

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/jmepjrga49xLmKXRF/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"data":"[{\"name\":\"Ann\",\"age\":30},{\"name\":\"Bob\",\"age\":25}]","fromFormat":"json","toFormat":"csv"}'
```
