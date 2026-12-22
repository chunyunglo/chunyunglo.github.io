---
title: "計算 API：數學運算式與統計（Calculator API）"
date: 2026-11-30T05:57:18.004Z
description: "為 AI 代理與應用程式提供精確的算術與統計。安全地計算數學運算式，並對一組數字取得計數、總和、平均、中位數、眾數、變異數與標準差，讓你的大型語言模型不必猜數字。"
slug: "math-statistics-calculator-api"
keywords: ["math","statistics","calculator","api"]
---

為 AI 代理與應用程式提供精確的算術與統計。安全地計算數學運算式，並對一組數字取得計數、總和、平均、中位數、眾數、變異數與標準差，讓你的大型語言模型不必猜數字。

[在 Apify 上使用](https://apify.com/chun_yung_lo/math-statistics-calculator-api) · [GitHub 原始碼](https://github.com/chunyunglo/math-statistics-calculator-api)

## 價格

US$0.002 每次 calculation run. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入：

```json
{
  "expressions": [
    "2+3*4"
  ]
}
```

輸出：

```json
{
  "type": "expression",
  "expression": "2+3*4",
  "result": 14
}
```

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/axzkhcYBuNggX5xpz/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"expressions":["2+3*4"]}'
```
