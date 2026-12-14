---
title: "AI Memory Search and Recall API"
date: 2026-12-14T01:33:10.029Z
description: "Rank saved notes, preferences and project decisions against a question with BM25 and return the best matches for Claude, ChatGPT, Cursor or any MCP agent. Stateless, you pass the memories in."
slug: "ai-memory-search"
keywords: ["memory","search"]
---

Rank saved notes, preferences and project decisions against a question with BM25 and return the best matches for Claude, ChatGPT, Cursor or any MCP agent. Stateless, you pass the memories in.

[Run it on Apify](https://apify.com/chun_yung_lo/ai-memory-search) · [Source on GitHub](https://github.com/chunyunglo/ai-memory-search)

## Pricing

US$0.002 per memory search performed. Billed per use through your Apify account; new accounts get free monthly credit.

## Example

Input:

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

Output:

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

## Use it from code (API)

```bash
curl -X POST "https://api.apify.com/v2/acts/Q1qlJUfTb3XUbFdkc/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"memories":[{"id":"1","text":"User prefers dark mode and uses VS Code","tags":["preferences"]},{"id":"2","text":"Project Apollo uses PostgreSQL 15 for the database","tags":["project"]},{"id":"3","text":"Decision: deploy on Fly.io instead of AWS","tags":["decisions","project"]},{"id":"4","text":"Team standup is every weekday at 9am","tags":["team"]}],"query":"which database"}'
```
