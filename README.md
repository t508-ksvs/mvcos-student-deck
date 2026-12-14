# MVCOS 31–60+ 核心單字｜字根字族學生自學簡報

- **線上網站（GitHub Pages）**：https://t508-ksvs.github.io/mvcos-student-deck/
- **GitHub 倉儲**：https://github.com/t508-ksvs/mvcos-student-deck
- **直達範例**：`https://t508-ksvs.github.io/mvcos-student-deck/#word-51`、`#overview-51-60`

## 功能特色

1. **完整收錄 31–60（30 個核心單字）＋ 51–60 5×2 總圖**：三段直達（`31–40`、`41–50`、`51–60`）與全頁總覽搜尋（快捷鍵 `O`）。
2. **51–60 字族詳解預設收合**：進入單字卡先專注核心圖、詞根拆解、記憶口訣、例句與常見搭配；點擊「展開字族詳解」才展開字族延伸圖與對應發音按鈕。
3. **跨載具 WebTTS 語音（方案 A）**：核心字、例句、字族按鈕皆可點擊發音，支援 `0.9x` / `0.7x` 雙速切換，換頁自動中斷上一句。
4. **每十字末「看圖回想」與分段發音總表**：先看圖遮罩猜字再揭曉答案與跳回原卡；總表支援區段篩選、分段全聽與隱藏中文。
5. **本機進度保存（LocalStorage）**：使用固定 `word-31`～`word-60` 編號保存已學會進度，日後擴充 61+ 單字時可保留學生既有紀錄。

## 日後更新與擴充流程

1. 開新分支進行修改，不直接改壞正式 `main`：
   ```bash
   git checkout -b feat/add-61-70
   ```
2. 編輯 `data/words.js` 新增單字結構，並將轉檔後的 `.webp` 圖檔放進 `assets/images/core/` 與 `assets/images/extensions/`（原始高畫質 `.png` 請保留於 Google Drive）。
3. 執行語法與自動化測試確認全數通過：
   ```bash
   node --check data/words.js
   node --check assets/js/deck.js
   node --test
   ```
4. 確認無誤後合併回 `main`、推送至 GitHub 並加上版本標籤（例如 `v1.1-31-70`），GitHub Pages 將自動更新上線。
