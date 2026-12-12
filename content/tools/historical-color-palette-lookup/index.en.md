---
title: "Historical Color Palette Lookup"
date: 2026-12-12T01:29:13.662Z
description: "Look up historical colour names, hex codes and context for Roman, Japanese, Viking, Regency, Victorian, Islamic and other periods. Search by name, keyword or nearest hex."
slug: "historical-color-palette-lookup"
keywords: ["historical","color","palette","lookup"]
---

Look up historical colour names, hex codes and context for Roman, Japanese, Viking, Regency, Victorian, Islamic and other periods. Search by name, keyword or nearest hex.

[Run it on Apify](https://apify.com/chun_yung_lo/historical-color-palette-lookup) · [Source on GitHub](https://github.com/chunyunglo/historical-color-palette-lookup)

## Pricing

US$0.002 per colour lookup. Billed per use through your Apify account; new accounts get free monthly credit.

## Example

Input:

```json
{
  "query": "Tyrian purple",
  "limit": 1
}
```

Output:

```json
{
  "status": "ok",
  "query": "Tyrian purple",
  "name": "Tyrian purple",
  "nameNative": null,
  "hex": "#66023C",
  "rgb": "rgb(102, 2, 60)",
  "culture": "ancient-rome",
  "period": "Antiquity (Roman and Phoenician)",
  "material": "Murex sea-snail dye",
  "context": "Costly reddish purple reserved for emperors and senators.",
  "matchType": "name",
  "distance": null
}
```

## Use it from code (API)

```bash
curl -X POST "https://api.apify.com/v2/acts/EcC3e4o9aXJ7NJgJd/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"query":"Tyrian purple","limit":1}'
```
