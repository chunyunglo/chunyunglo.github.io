---
title: "DNS 查詢與網域風險檢查（DNS Lookup & Domain Risk Checker）"
date: 2026-12-03T01:28:14.016Z
description: "一次解析最多 25 個網域的 A、AAAA、MX、NS、TXT、SPF、DMARC 與 CAA 紀錄，並給出 0 到 100 分的風險評分，附上具體原因。為 AI 代理與自動化流程設計。"
slug: "domain-dns-trust-checker"
keywords: ["domain","dns","trust","checker"]
---

一次解析最多 25 個網域的 A、AAAA、MX、NS、TXT、SPF、DMARC 與 CAA 紀錄，並給出 0 到 100 分的風險評分，附上具體原因。為 AI 代理與自動化流程設計。

[在 Apify 上使用](https://apify.com/chun_yung_lo/domain-dns-trust-checker) · [GitHub 原始碼](https://github.com/chunyunglo/domain-dns-trust-checker)

## 價格

每檢查一批網域收費 US$0.005，透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入：

```json
{
  "domains": [
    "Example.COM"
  ],
  "checkDns": false
}
```

輸出：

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

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/Ox5GtXD67dd6bN8t1/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"domains":["Example.COM"],"checkDns":false}'
```
