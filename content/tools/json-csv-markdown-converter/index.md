---
title: "JSON 轉 CSV 與 Markdown 表格產生器（JSON to CSV Converter）"
date: 2026-11-28T01:07:29.746Z
description: "在 JSON、CSV 與 GitHub 風格的 Markdown 表格之間互相轉換。把巢狀 JSON 攤平成點號分隔的欄位，並以逐行錯誤訊息驗證 JSON 或 CSV。"
slug: "json-csv-markdown-converter"
keywords: ["json","csv","markdown","converter"]
---

在 JSON、CSV 與 GitHub 風格的 Markdown 表格之間互相轉換。把巢狀 JSON 攤平成點號分隔的欄位，並以逐行錯誤訊息驗證 JSON 或 CSV。

[在 Apify 上使用](https://apify.com/chun_yung_lo/json-csv-markdown-converter) · [GitHub 原始碼](https://github.com/chunyunglo/json-csv-markdown-converter)

## 價格

US$0.0015 每次 conversion or validation. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入：

```json
{
  "data": "[{\"name\":\"Alice\",\"age\":30},{\"name\":\"Bob\",\"age\":25}]",
  "outputFormat": "csv"
}
```

輸出：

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

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/sDCn2i0paKV2SdwfC/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"data":"[{\"name\":\"Alice\",\"age\":30},{\"name\":\"Bob\",\"age\":25}]","outputFormat":"csv"}'
```
