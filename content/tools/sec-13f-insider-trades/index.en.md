---
title: "SEC 13F Holdings & Insider Trades Scraper (Form 4)"
date: 2026-12-10T01:29:13.690Z
description: "Get SEC EDGAR 13F institutional holdings or Form 4 insider trades as clean JSON rows with links to the original filing. Look up by CIK or paste filing XML."
slug: "sec-13f-insider-trades"
keywords: ["sec","13f","insider","trades"]
---

Get SEC EDGAR 13F institutional holdings or Form 4 insider trades as clean JSON rows with links to the original filing. Look up by CIK or paste filing XML.

[Run it on Apify](https://apify.com/chun_yung_lo/sec-13f-insider-trades) · [Source on GitHub](https://github.com/chunyunglo/sec-13f-insider-trades)

## Pricing

US$0.03 per sec lookup completed. Billed per use through your Apify account; new accounts get free monthly credit.

## Example

Input:

```json
{
  "mode": "holdings13f",
  "cik": "CIK0000012345",
  "xml": "<informationTable xmlns='http://www.sec.gov/edgar/document/thirteenf/informationtable'><infoTable><nameOfIssuer>EXAMPLE CORP</nameOfIssuer><titleOfClass>COM</titleOfClass><cusip>123456109</cusip><value>1000000</value><shrsOrPrnAmt><sshPrnamt>5000</sshPrnamt><sshPrnamtType>SH</sshPrnamtType></shrsOrPrnAmt><investmentDiscretion>SOLE</investmentDiscretion><votingAuthority><Sole>5000</Sole><Shared>0</Shared><None>0</None></votingAuthority></infoTable></informationTable>"
}
```

Output:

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

## Use it from code (API)

```bash
curl -X POST "https://api.apify.com/v2/acts/hYlpDmjpwgOPi0Dv1/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"mode":"holdings13f","cik":"CIK0000012345","xml":"<informationTable xmlns='http://www.sec.gov/edgar/document/thirteenf/informationtable'><infoTable><nameOfIssuer>EXAMPLE CORP</nameOfIssuer><titleOfClass>COM</titleOfClass><cusip>123456109</cusip><value>1000000</value><shrsOrPrnAmt><sshPrnamt>5000</sshPrnamt><sshPrnamtType>SH</sshPrnamtType></shrsOrPrnAmt><investmentDiscretion>SOLE</investmentDiscretion><votingAuthority><Sole>5000</Sole><Shared>0</Shared><None>0</None></votingAuthority></infoTable></informationTable>"}'
```
