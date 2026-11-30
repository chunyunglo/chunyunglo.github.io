---
title: "Rental Property Deal Analyzer (Section 8 FMR & Cash Flow)"
date: 2026-11-30T06:00:20.731Z
description: "Analyze a rental property deal in seconds. Get monthly cash flow, cap rate, cash-on-cash return, DSCR and a PASS / NEAR-MISS / FAIL verdict against your own criteria, with market rent vs Section 8 FMR scenarios."
slug: "rental-property-deal-analyzer"
keywords: ["rental","property","deal","analyzer"]
---

Analyze a rental property deal in seconds. Get monthly cash flow, cap rate, cash-on-cash return, DSCR and a PASS / NEAR-MISS / FAIL verdict against your own criteria, with market rent vs Section 8 FMR scenarios.

[在 Apify 上使用](https://apify.com/chun_yung_lo/rental-property-deal-analyzer) · [GitHub 原始碼](https://github.com/chunyunglo/rental-property-deal-analyzer)

## 價格

US$0.01 每次 deal analyzed. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入:

```json
{
  "purchasePrice": 100000,
  "downPaymentPct": 100,
  "interestRatePct": 0,
  "closingCostPct": 0,
  "marketRent": 1000,
  "vacancyPct": 0,
  "maintenancePct": 0,
  "managementPct": 0,
  "capexPct": 0,
  "annualPropertyTax": 1200,
  "annualInsurance": 600
}
```

輸出:

```json
{
  "scenario": "Market rent",
  "monthlyRent": 1000,
  "vacancyPct": 0,
  "monthlyMortgage": 0,
  "noiMonthly": 850,
  "monthlyCashFlow": 850,
  "annualCashFlow": 10200,
  "capRatePct": 10.2,
  "cashOnCashPct": 10.2,
  "dscr": null,
  "rentToPricePct": 1,
  "cashInvested": 100000,
  "verdict": "PASS",
  "failedCriteria": [],
  "summary": "Market rent: PASS, cash flow $850.00/mo"
}
```

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/eJm5b0X0xcM1cBcR3/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"purchasePrice":100000,"downPaymentPct":100,"interestRatePct":0,"closingCostPct":0,"marketRent":1000,"vacancyPct":0,"maintenancePct":0,"managementPct":0,"capexPct":0,"annualPropertyTax":1200,"annualInsurance":600}'
```
