---
title: "Crypto Address Validator (Bitcoin, Ethereum, ENS)"
date: 2026-11-29T08:57:42.064Z
description: "Validate Bitcoin and Ethereum addresses offline in bulk. Detects address type and network, fixes EIP-55 checksums and computes ENS namehashes. No API key needed."
slug: "crypto-address-validator-ens"
keywords: ["crypto","address","validator","ens"]
---

Validate Bitcoin and Ethereum addresses offline in bulk. Detects address type and network, fixes EIP-55 checksums and computes ENS namehashes. No API key needed.

[在 Apify 上使用](https://apify.com/chun_yung_lo/crypto-address-validator-ens) · [GitHub 原始碼](https://github.com/chunyunglo/crypto-address-validator-ens)

## 價格

US$0.005 每次 batch of addresses checked. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入:

```json
{
  "addresses": [
    "0x5aaeb6053f3e94c9b9a09f33669435e7ef1beaed"
  ]
}
```

輸出:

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

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/KdnZZNfeqkfbRXbaC/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"addresses":["0x5aaeb6053f3e94c9b9a09f33669435e7ef1beaed"]}'
```
