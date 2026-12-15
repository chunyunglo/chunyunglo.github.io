---
title: "Survey Generator & Form Builder"
date: 2026-12-15T01:29:09.287Z
description: "Turn a plain-text list of questions into a ready-to-use form or survey: JSON Schema, SurveyJS JSON and HTML, with required fields, rating scales and conditional logic."
slug: "survey-generator-form-builder"
keywords: ["survey","generator","form","builder"]
---

Turn a plain-text list of questions into a ready-to-use form or survey: JSON Schema, SurveyJS JSON and HTML, with required fields, rating scales and conditional logic.

[Run it on Apify](https://apify.com/chun_yung_lo/survey-generator-form-builder) · [Source on GitHub](https://github.com/chunyunglo/survey-generator-form-builder)

## Pricing

US$0.01 per form generated. Billed per use through your Apify account; new accounts get free monthly credit.

## Example

Input:

```json
{
  "title": "Customer Feedback",
  "outline": "Your name (text, required)\nEmail (email)\nHow satisfied are you? (rating 1-5, required)"
}
```

Output:

```json
{
  "status": "ok",
  "title": "Customer Feedback",
  "questionCount": 3,
  "requiredCount": 2,
  "questions": [
    {
      "id": "q1",
      "label": "Your name",
      "type": "text",
      "required": true,
      "options": [],
      "ratingMax": null,
      "showIf": null
    },
    {
      "id": "q2",
      "label": "Email",
      "type": "email",
      "required": false,
      "options": [],
      "ratingMax": null,
      "showIf": null
    },
    {
      "id": "q3",
      "label": "How satisfied are you?",
      "type": "rating",
      "required": true,
      "options": [],
      "ratingMax": 5,
      "showIf": null
    }
  ],
  "jsonSchema": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "title": "Customer Feedback",
    "type": "object",
    "properties": {
      "q1": {
        "title": "Your name",
        "type": "string"
      },
      "q2": {
        "title": "Email",
        "type": "string",
        "format": "email"
      },
      "q3": {
        "title": "How satisfied are you?",
        "type": "integer",
        "minimum": 1,
        "maximum": 5
      }
    },
    "required": [
      "q1",
      "q3"
    ]
  },
  "surveyJson": {
    "title": "Customer Feedback",
    "pages": [
      {
        "name": "page1",
        "elements": [
          {
            "type": "text",
            "name": "q1",
            "title": "Your name",
            "isRequired": true
          },
          {
            "type": "text",
            "name": "q2",
            "title": "Email",
            "inputType": "email"
          },
          {
            "type": "rating",
            "name": "q3",
            "title": "How satisfied are you?",
            "rateMin": 1,
            "rateMax": 5,
            "isRequired": true
          }
        ]
      }
    ]
  },
  "html": "<form id='generated-form' method='post'>\n<h1>Customer Feedback</h1>\n<div class='field'><label for='q1'>Your name <span class='req'>*</span></label><input type='text' id='q1' name='q1' required></div>\n<div class='field'><label for='q2'>Email</label><input type='email' id='q2' name='q2'></div>\n<div class='field'><fieldset><legend>How satisfied are you? <span class='req'>*</span></legend><label><input type='radio' name='q3' value='1' required> 1</label><label><input type='radio' name='q3' value='2' required> 2</label><label><input type='radio' name='q3' value='3' required> 3</label><label><input type='radio' name='q3' value='4' required> 4</label><label><input type='radio' name='q3' value='5' required> 5</label></fieldset></div>\n<button type='submit'>Submit</button>\n</form>"
}
```

## Use it from code (API)

```bash
curl -X POST "https://api.apify.com/v2/acts/oEh8tYaSFlkXqpRcv/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"title":"Customer Feedback","outline":"Your name (text, required)\nEmail (email)\nHow satisfied are you? (rating 1-5, required)"}'
```
