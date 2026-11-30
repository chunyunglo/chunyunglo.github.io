---
title: "Rental Property Deal Analyzer (Section 8 FMR & Cash Flow)"
date: 2026-11-30T06:00:20.731Z
description: "Analyze a rental property deal in seconds. Get monthly cash flow, cap rate, cash-on-cash return, DSCR and a PASS / NEAR-MISS / FAIL verdict against your own criteria, with market rent vs Section 8 FMR scenarios."
slug: "rental-property-deal-analyzer"
keywords: ["rental","property","deal","analyzer"]
---

Analyze a rental property deal in seconds. Get monthly cash flow, cap rate, cash-on-cash return, DSCR and a PASS / NEAR-MISS / FAIL verdict against your own criteria, with market rent vs Section 8 FMR scenarios.

[Run it on Apify](https://apify.com/chun_yung_lo/rental-property-deal-analyzer) · [Source on GitHub](https://github.com/chunyunglo/rental-property-deal-analyzer)

## Pricing

US$0.01 per deal analyzed. Billed per use through your Apify account; new accounts get free monthly credit.

## Example

Input:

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

Output:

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

## Use it from code (API)

```bash
curl -X POST "https://api.apify.com/v2/acts/eJm5b0X0xcM1cBcR3/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"purchasePrice":100000,"downPaymentPct":100,"interestRatePct":0,"closingCostPct":0,"marketRent":1000,"vacancyPct":0,"maintenancePct":0,"managementPct":0,"capexPct":0,"annualPropertyTax":1200,"annualInsurance":600}'
```
