---
title: "EU Digital Product Passport (DPP) Compliance Checker"
date: 2026-12-09T01:33:43.653Z
description: "Check battery and electronics Digital Product Passport data against a field-level checklist inspired by the EU Battery Regulation and ESPR. Get a per-field report with status, GTIN check digits and GS1 Digital Link checks."
slug: "eu-dpp-compliance-checker"
keywords: ["dpp","compliance","checker"]
---

Check battery and electronics Digital Product Passport data against a field-level checklist inspired by the EU Battery Regulation and ESPR. Get a per-field report with status, GTIN check digits and GS1 Digital Link checks.

[Run it on Apify](https://apify.com/chun_yung_lo/eu-dpp-compliance-checker) · [Source on GitHub](https://github.com/chunyunglo/eu-dpp-compliance-checker)

## Pricing

US$0.005 per passport checked. Billed per use through your Apify account; new accounts get free monthly credit.

## Example

Input:

```json
{
  "productType": "battery_ev",
  "onlyProblems": true,
  "passport": {
    "batteryId": "BAT-2025-000123",
    "manufacturerName": "Example Cells GmbH",
    "manufacturerId": "DE-EORI-123456789",
    "manufacturingPlace": "Berlin, Germany",
    "manufacturingDate": "2025-03-14",
    "dataCarrierUrl": "https://id.example.com/01/04006381333931/21/000123",
    "batteryChemistry": "NMC811",
    "batteryWeightKg": 410.5,
    "ratedCapacityAh": 200,
    "nominalVoltageV": 400,
    "ratedEnergyKwh": 80,
    "hazardousSubstances": [
      "Lithium hexafluorophosphate"
    ],
    "euDeclarationOfConformityUrl": "https://example.com/doc/eu-doc.pdf",
    "expectedLifetimeCycles": 1500,
    "dismantlingInstructionsUrl": "https://example.com/dismantle",
    "carbonFootprintKgCo2ePerKwh": 85.2,
    "carbonFootprintStudyUrl": "https://example.com/cf.pdf",
    "recycledContentCobaltPercent": 16,
    "recycledContentLeadPercent": 85,
    "recycledContentLithiumPercent": 6,
    "recycledContentNickelPercent": 6,
    "stateOfHealthPercent": 100
  }
}
```

Output:

```json
{
  "rowType": "summary",
  "status": "ok",
  "productType": "battery_ev",
  "passed": true,
  "requiredTotal": 19,
  "requiredOk": 19,
  "requiredMissing": 0,
  "requiredInvalid": 0,
  "recommendedMissing": 0,
  "recommendedInvalid": 0,
  "completenessPercent": 100,
  "unknownFields": []
}
```

## Use it from code (API)

```bash
curl -X POST "https://api.apify.com/v2/acts/hpIHsL9ZLbt2tC1Bc/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"productType":"battery_ev","onlyProblems":true,"passport":{"batteryId":"BAT-2025-000123","manufacturerName":"Example Cells GmbH","manufacturerId":"DE-EORI-123456789","manufacturingPlace":"Berlin, Germany","manufacturingDate":"2025-03-14","dataCarrierUrl":"https://id.example.com/01/04006381333931/21/000123","batteryChemistry":"NMC811","batteryWeightKg":410.5,"ratedCapacityAh":200,"nominalVoltageV":400,"ratedEnergyKwh":80,"hazardousSubstances":["Lithium hexafluorophosphate"],"euDeclarationOfConformityUrl":"https://example.com/doc/eu-doc.pdf","expectedLifetimeCycles":1500,"dismantlingInstructionsUrl":"https://example.com/dismantle","carbonFootprintKgCo2ePerKwh":85.2,"carbonFootprintStudyUrl":"https://example.com/cf.pdf","recycledContentCobaltPercent":16,"recycledContentLeadPercent":85,"recycledContentLithiumPercent":6,"recycledContentNickelPercent":6,"stateOfHealthPercent":100}}'
```
