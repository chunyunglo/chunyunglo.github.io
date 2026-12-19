---
title: "Apple App"
description: "羅俊詠以 Apple 開發者身分獨立開發的 App，包含研究人脈路線規劃工具 Labmap、個人資產管理工具資產帳本，以及開發中的兒童程式教育 App Botlingo、筆記 App Slatenote 與會議輔助工具 Slatemeet。"
eyebrow: "Apple 開發者"
requirementNote: "以下的 Mac App 皆只支援搭載 Apple 晶片（M1 及之後機型）的 Mac，無法在 Intel 處理器的 Mac 上執行。"
labels:
  download: "下載"
  version: "版本"
  size: "檔案大小"
  requires: "系統需求"
  features: "主要功能"
  privacy: "隱私"
  checksum: "SHA-256 檢查碼"
  inDevelopment: "開發中"
  available: "可下載"
  notAvailable: "目前尚未開放下載。"
  links: "相關連結"
  installTitle: "安裝方式"
  verifyTitle: "核對檔案"
install:
- "按下「下載」取得 .dmg 安裝檔。"
- "打開下載的 .dmg，將 App 圖示拖進「應用程式」資料夾。"
- "從「應用程式」資料夾或 Launchpad 開啟 App。"
installNote: "所有安裝檔皆以 Apple Developer ID 簽署，並已通過 Apple 公證（notarization），開啟時不會出現「無法驗證開發者」的警告。"
verify: "如需確認檔案在下載過程中沒有損壞，可在「終端機」執行以下指令，並將結果與頁面上的 SHA-256 檢查碼比對："
apps:
- id: labmap
  name: Labmap
  icon: labmap.png
  status: available
  tagline: "從一位認識的教授出發，找出通往理想實驗室的人脈路線"
  summary: "Labmap 協助正在申請研究所、尋找指導教授或交換機會的學生，從一位自己認識的教授出發，規劃通往目標研究主題、機構或地區的引薦路線。資料來自 OpenAlex 的論文合著紀錄與 Academic Family Tree 的師承資料，每一段連結都附有可查核的證據。"
  features:
  - "**路線規劃**：從起點教授出發，依序經過想去的研究主題、機構或地區，列出可能的引薦路線，並以路線中最弱的一段評估整條路線的強度。"
  - "**證據可查**：每一段連結都列出依據，例如共同發表的論文數與最近一次合作的年份、指導關係，或是否任職於同一機構。"
  - "**研究者地圖**：搜尋任何一位研究者，即可在地圖上檢視其師承、合著者與經歷分布。"
  - "**尋找指導教授**：可依 h 指數、到職年數與近年論文數篩選，找出可能正在招收第一批學生的新進教師。"
  privacy: "查詢結果與快取都儲存在你的 Mac 上；關鍵字翻譯使用 Apple 裝置端模型或本機的 Ollama 執行，不會傳送到外部服務。"
  note: "查詢結果是線索而非保證，同名同姓、過時的機構資料與師承資料的涵蓋範圍都可能影響準確度。未設定 OpenAlex API key 時，同一網路每日共用有限的查詢額度，可至 openalex.org 免費申請。"
  requires: "Apple 晶片 Mac、macOS 13 以上，查詢時需連接網路"
  version: "0.2"
  size: "106 MB"
  url: "https://github.com/chunyunglo/chunyunglo.github.io/releases/download/labmap-v0.2/Labmap-0.2-arm64.dmg"
  file: "Labmap-0.2-arm64.dmg"
  sha256: "b1adbafdef7c94d4271c804d81ae30649b703ba7fed3617e30af943b58e48b0d"
- id: wealth-ledger
  name: 資產帳本
  icon: wealth-ledger.png
  status: available
  tagline: "在同一個地方管理資產、持股、配息與日常記帳"
  summary: "資產帳本是一款個人資產管理 App，整合台股、美股、ETF、外幣與定存等資產，自動更新報價與匯率，並結合配息行事曆與日常記帳，讓你隨時掌握整體財務狀況。"
  features:
  - "**總覽**：以新臺幣換算總資產與資產配置；金額可一鍵隱藏（⌘⇧H），在公開場合也能安心使用。"
  - "**看盤**：台股盤中報價每 10 秒更新，美股與國際行情來自 Yahoo Finance，並提供自選股、族群、籌碼與行事曆。"
  - "**配息與事件**：彙整配息、付息、定存到期與財報日期，並估算未來 12 個月的配息與利息收入。"
  - "**記帳**：記錄每月收入與支出，買賣紀錄可同步更新持有部位的股數與成本。"
  - "**外觀**：提供淺色、深色與跟隨系統三種外觀，介面為繁體中文。"
  privacy: "所有資料只儲存在你的 Mac 上，不需要註冊帳號。首次開啟時會載入四筆範例資料，可直接修改或刪除。"
  requires: "Apple 晶片 Mac、macOS 11 以上，更新報價時需連接網路"
  version: "1.0.0"
  size: "175 MB"
  url: "https://github.com/chunyunglo/chunyunglo.github.io/releases/download/wealth-ledger-v1.0.0/WealthLedger-1.0.0-arm64.dmg"
  file: "WealthLedger-1.0.0-arm64.dmg"
  sha256: "c976075fd78f8dadd58fb2c8810362d44ac01218b391cf9929f9dedcc4ea9dcd"
- id: botlingo
  name: Botlingo
  icon: botlingo.png
  status: development
  tagline: "跟機器人說話，學會運算思維"
  summary: "Botlingo 讓孩子用說話學寫程式。孩子只要說出「往前走 2 秒然後右轉 1 秒」，Botlingo 就會陪孩子把想法拆解成積木程式，再讓 LEGO MINDSTORMS EV3 機器人照著執行。"
  features:
  - "**用聊天學習**：支援中文與英文，也能直接提問，例如「什麼是迴圈？」。"
  - "**運算思維四步驟**：拆解問題、找出規律、抓住重點、排好步驟，每一步都會畫在畫面上。"
  - "**闖關課程**：13 章共 100 關，從下指令、重複、除錯到感測器與條件判斷；沒有機器人也能在畫面上的場地練習。"
  - "**積木與 Python**：同一個程式可以用積木或 Python 檢視，逐步銜接到真正的程式語言。"
  - "**連接 EV3**：透過藍牙或 USB 連線，使用原廠韌體，不需要刷機。"
  privacy: "AI 模型完全在 Mac 上執行，不需要帳號，也不收集任何資料。首次使用時需下載約 3.35 GB 的模型，之後可離線使用。"
  note: "LEGO、MINDSTORMS 與 EV3 是 LEGO 集團的商標。Botlingo 並非 LEGO 集團的產品，也未獲得其贊助或認可。"
  requires: "Apple 晶片 Mac、8 GB 以上記憶體、macOS 14 以上；LEGO MINDSTORMS EV3（原廠韌體）"
  version: "1.0.0"
- id: slatenote
  name: Slatenote
  icon: slatenote.png
  status: development
  tagline: "打字和手寫在同一份文件裡的筆記 App"
  summary: "Slatenote 是在 iPhone、iPad 與 Mac 上使用的筆記 App。同一份文件裡可以打字，也可以用 Apple Pencil 手寫，刪除文字時不會誤刪手寫內容。"
  features:
  - "**打字與手寫並存**：文字與 Apple Pencil 手寫放在同一份文件中，各自編輯、互不影響。"
  - "**白板與心智圖**：可手寫的白板與心智圖，方便整理想法與概念之間的關係。"
  - "**PDF 標註與公式鍵盤**：直接在 PDF 上標註，並以公式鍵盤輸入數學式。"
  - "**閃卡複習**：把筆記內容做成閃卡，安排複習。"
  - "**錄音逐字稿**：錄音時自動產生逐字稿，與筆記保存在一起。"
  privacy: "筆記以一般的 Markdown 檔案儲存，並透過你自己的 iCloud 同步，日後也能用其他工具開啟。"
  note: "Slatenote 採訂閱制，提供 7 天免費試用。目前正在等待 App Store 審查，可先至官網登記，上架時會收到通知。"
  requires: "iPhone、iPad（iOS／iPadOS 18 以上）與 Mac"
  links:
  - name: "官方網站"
    url: "https://slatenote.pages.dev"
  - name: "搶先登記"
    url: "https://slatenote.pages.dev/waitlist"
- id: slatemeet
  name: Slatemeet
  icon: slatemeet.png
  status: development
  tagline: "開會或上課時，自動帶出你自己過去的檔案與分析"
  summary: "Slatemeet 是在開會或上課時使用的 Mac App。當討論提到某個主題，它會從你自己過去的檔案、結果與分析方法中找出相關內容，自動以卡片呈現，讓你不必中斷討論去翻找資料。外觀與 Slatenote 屬於同一個設計家族。"
  features:
  - "**即時帶出相關資料**：依照當下討論的內容，自動找出你過去的檔案、結果與分析方法。"
  - "**只引用你自己的資料**：卡片內容都來自你既有的檔案，不讓 AI 自行編造內容。"
  privacy: "所有處理都在你的 Mac 上執行，資料不會上傳到雲端。"
  note: "Slatemeet 目前仍在內部測試，尚未公開。"
  requires: "Apple 晶片 Mac、macOS 14 以上"
---

以下是我以 Apple 開發者身分獨立開發的 App。每個 App 都附有功能介紹與系統需求；已發布的 App 可直接下載安裝，開發中的 App 也會在這裡持續更新進度。
