---
title: "DNS Lookup & Domain Risk Checker (MX, SPF, DMARC)"
date: 2026-12-03T01:28:14.016Z
description: "Resolve A, AAAA, MX, NS, TXT, SPF, DMARC and CAA records for up to 25 domains and get a transparent 0-100 risk score with named reasons. Built for AI agents and automation."
slug: "domain-dns-trust-checker"
keywords: ["domain","dns","trust","checker"]
---

Resolve A, AAAA, MX, NS, TXT, SPF, DMARC and CAA records for up to 25 domains and get a transparent 0-100 risk score with named reasons. Built for AI agents and automation.

[Run it on Apify](https://apify.com/chun_yung_lo/domain-dns-trust-checker) · [Source on GitHub](https://github.com/chunyunglo/domain-dns-trust-checker)

## Pricing

US$0.005 per domain batch checked. Billed per use through your Apify account; new accounts get free monthly credit.

## Example

Input:

```json
{
  "domains": [
    "Example.COM"
  ],
  "checkDns": false
}
```

Output:

```json
{
  "domain": "Example.COM",
  "normalizedDomain": "example.com",
  "status": "ok",
  "dnsChecked": false,
  "aRecords": [],
  "aaaaRecords": [],
  "mxRecords": [],
  "nsRecords": [],
  "hasSpf": null,
  "hasDmarc": null,
  "dmarcPolicy": null,
  "hasCaa": null,
  "riskScore": 0,
  "riskLevel": "low",
  "riskSignals": [],
  "summary": "Low risk (0/100): no risk signals found",
  "error": null
}
```

## Use it from code (API)

```bash
curl -X POST "https://api.apify.com/v2/acts/Ox5GtXD67dd6bN8t1/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"domains":["Example.COM"],"checkDns":false}'
```
