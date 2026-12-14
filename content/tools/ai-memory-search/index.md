---
title: "AI Memory Search and Recall API"
date: 2026-12-14T01:33:10.029Z
description: "Rank saved notes, preferences and project decisions against a question with BM25 and return the best matches for Claude, ChatGPT, Cursor or any MCP agent. Stateless, you pass the memories in."
slug: "ai-memory-search"
keywords: ["memory","search"]
---

Rank saved notes, preferences and project decisions against a question with BM25 and return the best matches for Claude, ChatGPT, Cursor or any MCP agent. Stateless, you pass the memories in.

[在 Apify 上使用](https://apify.com/chun_yung_lo/ai-memory-search) · [GitHub 原始碼](https://github.com/chunyunglo/ai-memory-search)

## 價格

US$0.002 每次 memory search performed. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入:

```json
{
  "memories": [
    {
      "id": "1",
      "text": "User prefers dark mode and uses VS Code",
      "tags": [
        "preferences"
      ]
    },
    {
      "id": "2",
      "text": "Project Apollo uses PostgreSQL 15 for the database",
      "tags": [
        "project"
      ]
    },
    {
      "id": "3",
      "text": "Decision: deploy on Fly.io instead of AWS",
      "tags": [
        "decisions",
        "project"
      ]
    },
    {
      "id": "4",
      "text": "Team standup is every weekday at 9am",
      "tags": [
        "team"
      ]
    }
  ],
  "query": "which database"
}
```

輸出:

```json
{
  "status": "ok",
  "rank": 1,
  "id": "2",
  "text": "Project Apollo uses PostgreSQL 15 for the database",
  "tags": [
    "project"
  ],
  "score": 0.8352,
  "matchedTerms": [
    "database"
  ],
  "message": ""
}
```

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/Q1qlJUfTb3XUbFdkc/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"memories":[{"id":"1","text":"User prefers dark mode and uses VS Code","tags":["preferences"]},{"id":"2","text":"Project Apollo uses PostgreSQL 15 for the database","tags":["project"]},{"id":"3","text":"Decision: deploy on Fly.io instead of AWS","tags":["decisions","project"]},{"id":"4","text":"Team standup is every weekday at 9am","tags":["team"]}],"query":"which database"}'
```
