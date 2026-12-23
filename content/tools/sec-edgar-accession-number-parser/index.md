---
title: "SEC EDGAR Accession Number Parser & Link Builder"
date: 2026-12-12T01:26:08.243Z
description: "Parse SEC EDGAR accession numbers or filing URLs into filer ID, year and sequence, and build the EDGAR filing index, folder and data.sec.gov API links. Offline, no API key."
slug: "sec-edgar-accession-number-parser"
keywords: ["sec","edgar","accession","number"]
---

Parse SEC EDGAR accession numbers or filing URLs into filer ID, year and sequence, and build the EDGAR filing index, folder and data.sec.gov API links. Offline, no API key.

[在 Apify 上使用](https://apify.com/chun_yung_lo/sec-edgar-accession-number-parser) · [GitHub 原始碼](https://github.com/chunyunglo/sec-edgar-accession-number-parser)

## 價格

US$0.002 每次 parse call (up to 500 items). 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入:

```json
{
  "items": [
    "0000320193-23-000106"
  ],
  "cik": "320193"
}
```

輸出:

```json
{
  "input": "0000320193-23-000106",
  "status": "ok",
  "accessionNumber": "0000320193-23-000106",
  "filerIdPrefix": "0000320193",
  "year": 2023,
  "sequence": 106,
  "cik": "320193",
  "cikPadded": "0000320193",
  "folderUrl": "https://www.sec.gov/Archives/edgar/data/320193/000032019323000106/",
  "indexUrl": "https://www.sec.gov/Archives/edgar/data/320193/000032019323000106/0000320193-23-000106-index.htm",
  "submissionsApiUrl": "https://data.sec.gov/submissions/CIK0000320193.json",
  "companyFactsUrl": "https://data.sec.gov/api/xbrl/companyfacts/CIK0000320193.json",
  "message": "Parsed."
}
```

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/CVm8SGCV4galSQU4W/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"items":["0000320193-23-000106"],"cik":"320193"}'
```
