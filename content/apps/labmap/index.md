---
title: Labmap
description: Labmap 協助正在申請研究所、尋找指導教授或交換機會的學生，從一位自己認識的教授出發，規劃通往目標研究主題、機構或地區的引薦路線。資料來自 OpenAlex 的論文合著紀錄與 Academic Family Tree 的師承資料，每一段連結都附有可查核的證據。
weight: 1
status: available
tagline: 從一位認識的教授出發，找出通往理想實驗室的人脈路線
summary: Labmap 協助正在申請研究所、尋找指導教授或交換機會的學生，從一位自己認識的教授出發，規劃通往目標研究主題、機構或地區的引薦路線。資料來自 OpenAlex 的論文合著紀錄與 Academic Family Tree 的師承資料，每一段連結都附有可查核的證據。
features:
- "**路線規劃**：從起點教授出發，依序經過想去的研究主題、機構或地區，列出可能的引薦路線，並以路線中最弱的一段評估整條路線的強度。"
- "**證據可查**：每一段連結都列出依據，例如共同發表的論文數與最近一次合作的年份、指導關係，或是否任職於同一機構。"
- "**研究者地圖**：搜尋任何一位研究者，即可在地圖上檢視其師承、合著者與經歷分布。"
- "**尋找指導教授**：可依 h 指數、到職年數與近年論文數篩選，找出可能正在招收第一批學生的新進教師。"
privacy: 查詢結果與快取都儲存在你的 Mac 上；關鍵字翻譯使用 Apple 裝置端模型或本機的 Ollama 執行，不會傳送到外部服務。
note: 查詢結果是線索而非保證，同名同姓、過時的機構資料與師承資料的涵蓋範圍都可能影響準確度。未設定 OpenAlex API key 時，同一網路每日共用有限的查詢額度，可至 openalex.org 免費申請。
requires: "Apple 晶片（M1 及之後）Mac、macOS 13 以上，查詢時需連接網路；不支援 Intel 處理器的 Mac"
version: '0.3'
size: "107 MB"
downloadUrl: "https://github.com/chunyunglo/chunyunglo.github.io/releases/download/labmap-v0.3/Labmap-0.3-arm64.dmg"
file: Labmap-0.3-arm64.dmg
sha256: 60a8d77aa558991bd3bd08a7b955de95d1ab42a30e3dea526741b5fc72e9f273
anchor: labmap
competition:
  need: 申請研究所、尋找指導教授或交換機會時，學生通常只認識一兩位教授，很難判斷如何透過人脈接觸到目標實驗室。既有工具大多回答「某個人或某篇論文在哪裡」，卻沒有回答「從我認識的人出發，可以走哪一條引薦路線」。
  alternatives:
  - name: Google Scholar、Semantic Scholar、OpenAlex
    strength: 論文與作者資料完整，查詢與引用分析都很方便。
    gap: 能查到合著紀錄，但不會把師承、合著與機構串成可比較的引薦路線。
  - name: ResearchRabbit、Connected Papers
    strength: 以視覺化網絡呈現相關文獻，適合探索研究領域。
    gap: 核心是找文獻，而不是規劃人與人之間的接觸路徑。
  - name: Academic Family Tree（前身為 Neurotree）
    strength: 由志工維護的師承資料庫，能查看一位研究者的指導脈絡。
    gap: 以單一人物的師承查詢為主，無法評估整條路線的強度。
  edge: Labmap 把師承、合著與機構資料放在同一張圖上，從一位教授出發規劃通往目標主題或機構的路線，並以路線中最弱的一段評估整條路線，每一段連結都附上可查核的依據。
---
