---
title: "Crypto Address Validator: Bitcoin, Ethereum & ENS"
date: 2026-11-29T08:57:42.064Z
description: "Validate Bitcoin and Ethereum addresses offline in bulk. Detects address type and network, fixes EIP-55 checksums and computes ENS namehashes. No API key needed."
slug: "crypto-address-validator-ens"
keywords: ["crypto","address","validator","ens"]
---

Validate Bitcoin and Ethereum addresses offline in bulk. Detects address type and network, fixes EIP-55 checksums and computes ENS namehashes. No API key needed.

[Run it on Apify](https://apify.com/chun_yung_lo/crypto-address-validator-ens) · [Source on GitHub](https://github.com/chunyunglo/crypto-address-validator-ens)

## Pricing

US$0.005 per batch of addresses checked. Billed per use through your Apify account; new accounts get free monthly credit.

## Example

Input:

```json
{
  "addresses": [
    "0x5aaeb6053f3e94c9b9a09f33669435e7ef1beaed"
  ]
}
```

Output:

```json
{
  "input": "0x5aaeb6053f3e94c9b9a09f33669435e7ef1beaed",
  "kind": "ethereum_address",
  "valid": true,
  "network": "ethereum",
  "address_type": "EOA_or_contract",
  "normalized": "0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed",
  "payload_hex": null,
  "witness_version": null,
  "namehash": null,
  "error": null
}
```

## Use it from code (API)

```bash
curl -X POST "https://api.apify.com/v2/acts/KdnZZNfeqkfbRXbaC/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"addresses":["0x5aaeb6053f3e94c9b9a09f33669435e7ef1beaed"]}'
```
