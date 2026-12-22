---
title: "加密貨幣回測工具：交易策略與夏普比率（Crypto Backtester）"
date: 2026-12-10T01:32:44.882Z
description: "對你提供的加密貨幣價格序列回測 SMA 交叉、動量或買進持有策略。避免前視偏誤、計入手續費，並回傳報酬、最大回撤、夏普比率，以及機率與校正夏普比率。"
slug: "crypto-strategy-backtester"
keywords: ["crypto","strategy","backtester"]
---

對你提供的加密貨幣價格序列回測 SMA 交叉、動量或買進持有策略。避免前視偏誤、計入手續費，並回傳報酬、最大回撤、夏普比率，以及機率與校正夏普比率。

[在 Apify 上使用](https://apify.com/chun_yung_lo/crypto-strategy-backtester) · [GitHub 原始碼](https://github.com/chunyunglo/crypto-strategy-backtester)

## 價格

US$0.01 每次 backtest completed. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入：

```json
{
  "prices": [
    100,
    110,
    121
  ],
  "strategy": "buyAndHold",
  "feeBps": 0
}
```

輸出：

```json
{
  "status": "ok",
  "strategy": "buyAndHold",
  "periods": 2,
  "totalReturnPct": 21,
  "annualizedReturnPct": 128330558031338770,
  "annualizedVolatilityPct": null,
  "sharpeRatio": null,
  "maxDrawdownPct": 0,
  "trades": 1,
  "winRatePct": 100,
  "buyAndHoldReturnPct": 21,
  "probabilisticSharpeRatio": null,
  "deflatedSharpeRatio": null,
  "numTrials": 1,
  "verdict": "insufficient_data",
  "note": "Strategy returns have zero variance, so Sharpe ratios are not defined."
}
```

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/FOi5psdfhlrpGhKEM/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"prices":[100,110,121],"strategy":"buyAndHold","feeBps":0}'
```
