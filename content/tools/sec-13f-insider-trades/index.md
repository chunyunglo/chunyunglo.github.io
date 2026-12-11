---
title: "SEC 13F Holdings & Insider Trades Scraper (Form 4)"
date: 2026-12-10T01:29:13.690Z
description: "Get SEC EDGAR 13F institutional holdings or Form 4 insider trades as clean JSON rows with links to the original filing. Look up by CIK or paste filing XML."
slug: "sec-13f-insider-trades"
keywords: ["sec","13f","insider","trades"]
---

Get SEC EDGAR 13F institutional holdings or Form 4 insider trades as clean JSON rows with links to the original filing. Look up by CIK or paste filing XML.

[在 Apify 上使用](https://apify.com/chun_yung_lo/sec-13f-insider-trades) · [GitHub 原始碼](https://github.com/chunyunglo/sec-13f-insider-trades)

## 價格

US$0.03 每次 sec lookup completed. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入:

```json
{
  "mode": "holdings13f",
  "cik": "CIK0000012345",
  "xml": "<informationTable xmlns='http://www.sec.gov/edgar/document/thirteenf/informationtable'><infoTable><nameOfIssuer>EXAMPLE CORP</nameOfIssuer><titleOfClass>COM</titleOfClass><cusip>123456109</cusip><value>1000000</value><shrsOrPrnAmt><sshPrnamt>5000</sshPrnamt><sshPrnamtType>SH</sshPrnamtType></shrsOrPrnAmt><investmentDiscretion>SOLE</investmentDiscretion><votingAuthority><Sole>5000</Sole><Shared>0</Shared><None>0</None></votingAuthority></infoTable></informationTable>"
}
```

輸出:

```json
{
  "status": "ok",
  "message": null,
  "cik": "12345",
  "accessionNumber": null,
  "form": null,
  "filingDate": null,
  "reportDate": null,
  "filingUrl": null,
  "nameOfIssuer": "EXAMPLE CORP",
  "titleOfClass": "COM",
  "cusip": "123456109",
  "figi": null,
  "valueReported": 1000000,
  "shares": 5000,
  "sharesType": "SH",
  "putCall": null,
  "investmentDiscretion": "SOLE",
  "votingSole": 5000,
  "votingShared": 0,
  "votingNone": 0
}
```

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/hYlpDmjpwgOPi0Dv1/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"mode":"holdings13f","cik":"CIK0000012345","xml":"<informationTable xmlns='http://www.sec.gov/edgar/document/thirteenf/informationtable'><infoTable><nameOfIssuer>EXAMPLE CORP</nameOfIssuer><titleOfClass>COM</titleOfClass><cusip>123456109</cusip><value>1000000</value><shrsOrPrnAmt><sshPrnamt>5000</sshPrnamt><sshPrnamtType>SH</sshPrnamtType></shrsOrPrnAmt><investmentDiscretion>SOLE</investmentDiscretion><votingAuthority><Sole>5000</Sole><Shared>0</Shared><None>0</None></votingAuthority></infoTable></informationTable>"}'
```
