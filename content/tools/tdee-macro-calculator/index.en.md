---
title: "Calorie & Macro Calculator (TDEE, BMR, BMI)"
date: 2026-12-01T09:57:28.165Z
description: "Calculate BMR, TDEE, a goal-based calorie target and daily and per-meal protein, carb and fat grams from age, sex, weight, height and activity level. Deterministic and instant."
slug: "tdee-macro-calculator"
keywords: ["tdee","macro","calculator"]
---

Calculate BMR, TDEE, a goal-based calorie target and daily and per-meal protein, carb and fat grams from age, sex, weight, height and activity level. Deterministic and instant.

[Run it on Apify](https://apify.com/chun_yung_lo/tdee-macro-calculator) · [Source on GitHub](https://github.com/chunyunglo/tdee-macro-calculator)

## Pricing

US$0.001 per calculation completed. Billed per use through your Apify account; new accounts get free monthly credit.

## Example

Input:

```json
{
  "sex": "male",
  "ageYears": 30,
  "weightKg": 80,
  "heightCm": 180,
  "activityLevel": "moderate"
}
```

Output:

```json
{
  "status": "ok",
  "sex": "male",
  "ageYears": 30,
  "weightKg": 80,
  "heightCm": 180,
  "activityLevel": "moderate",
  "goal": "maintain",
  "dietType": "balanced",
  "formula": "Mifflin-St Jeor",
  "bmr": 1780,
  "tdee": 2759,
  "targetCalories": 2759,
  "proteinGrams": 172.4,
  "carbsGrams": 310.4,
  "fatGrams": 92,
  "bmi": 24.7,
  "mealsPerDay": 3,
  "caloriesPerMeal": 920,
  "proteinPerMealGrams": 57.5,
  "carbsPerMealGrams": 103.5,
  "fatPerMealGrams": 30.7,
  "warning": null
}
```

## Use it from code (API)

```bash
curl -X POST "https://api.apify.com/v2/acts/vSgsqXI5kJra9cnl2/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"sex":"male","ageYears":30,"weightKg":80,"heightCm":180,"activityLevel":"moderate"}'
```
