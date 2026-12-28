---
title: "熱量與巨量營養素計算機（TDEE、BMR、BMI）（Calorie & Macro Calculator）"
date: 2026-12-01T09:57:28.165Z
description: "依年齡、性別、體重、身高與活動量，計算基礎代謝率（BMR）、每日總消耗熱量（TDEE）、依目標設定的熱量目標，以及每日與每餐的蛋白質、碳水化合物與脂肪克數。結果固定、即時計算。"
slug: "tdee-macro-calculator"
keywords: ["tdee","macro","calculator"]
---

依年齡、性別、體重、身高與活動量，計算基礎代謝率（BMR）、每日總消耗熱量（TDEE）、依目標設定的熱量目標，以及每日與每餐的蛋白質、碳水化合物與脂肪克數。結果固定、即時計算。

[在 Apify 上使用](https://apify.com/chun_yung_lo/tdee-macro-calculator) · [GitHub 原始碼](https://github.com/chunyunglo/tdee-macro-calculator)

## 價格

US$0.001 每次 calculation completed. 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入：

```json
{
  "sex": "male",
  "ageYears": 30,
  "weightKg": 80,
  "heightCm": 180,
  "activityLevel": "moderate"
}
```

輸出：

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

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/vSgsqXI5kJra9cnl2/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"sex":"male","ageYears":30,"weightKg":80,"heightCm":180,"activityLevel":"moderate"}'
```
