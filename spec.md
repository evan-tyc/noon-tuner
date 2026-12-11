# 瘋狂營養化學室（Mad Nutrition Lab）— 收斂與體驗升級版規格書

> 本文件為「完全跳脫常規的辦公室午餐抽籤網頁」經第一性原理分析與 UI/UX 實測反饋升級後的正式規格書，兼顧高食慾暖調設計、3 秒看懂的零學習操作，以及長期可維護的單一真相來源架構。

---

## 1. 專案定位與第一性原理演進

### 1.1 核心問題與切入點
傳統午餐抽籤網頁總要求使用者先輸入餐廳清單，再執行轉盤或拉霸；但上班族每天中午真正的困境是「連想吃什麼方向都沒頭緒」。本專案捨棄前置清單管理，改造成一台**無清單感官午餐調理機**：透過點選檔位或拉動三條實體刻度滑軌，從風味顯示窗看見即時對應的食物剪影與口語推論，最後按下實體出餐鍵，列印出今日命定午餐出單小票。

### 1.2 UI/UX 痛點修正與視覺升級
針對初版實測的三項體驗反饋進行徹底重構：
- **從冷暗生化感轉為高食慾暖調**：捨棄抑制食慾的深墨黑綠與螢光毒綠，改採奶油紙桌面（`#F5EFE2`）、霧面米灰機殼（`#E7E2D8`）、胡桃木護條（`#7A5230`）搭配焦糖蕃茄橘（`#E84E1B`）、融化起司黃（`#F2B705`）與清爽羅勒綠（`#5B8A4E`）。
- **零門檻 3 秒看懂操作**：標題直接點明「今日午餐調理機」，並將難拉的圓旋鈕升級為「**KOSMA 風格毫米刻度滑軌 ＋ 可直接點選的三段實體檔位鍵**」，搭配黑底高對比「風味顯示窗」呈現 Risograph 食物剪影與口語風味線索。
- **手機 `100dvh` 掌機體驗**：手機版（`< 640px`）切換為滿版 `min-h-[100dvh]` 緊湊掌機佈局，一屏納下所有操作控制與安全區留白；桌面版恢復奶油紙背景與胡桃木完整機身。

---

## 2. 系統架構與長期可維護設計（Single Source of Truth）

為方便課程結束後持續換膚與迭代功能，嚴格遵守單一真相來源拆分：

1. **語意化設計變數層（`src/style.css` ＋ `src/utils/themeTokens.js`）**
   - 全站所有色票、材質紋理與出單小票樣式集中定義於 `src/style.css` 的 `:root` 語意變數（`--surface-*`、`--ink-*`、`--accent-*`、`--wood-*`、`--border-*`）。
   - Canvas 繪圖透過 `readThemeColor()` 讀取 CSS 變數，徹底消除散落於 Vue 元件或 JS 的寫死色碼。
2. **滑軌與預設參數設定層（`src/data/labConfig.js`）**
   - 集中宣告 `INITIAL_PARAMS` 與 `SLIDER_CONFIGS`（包含 `01 想走多遠`、`02 想吃多罪惡`、`03 荷包防線` 與各自三段檔位標籤），主介面透過 `v-for` 動態渲染。
3. **餐點圖鑑與純運算層（`src/data/meals.js`）**
   - 保存 24 道精選台灣上班族餐點（`DEFAULT_MEALS`），保留 `crystallizeMeal()` 距離加權隨機演算法，並新增 `analyzeCraving()` 輸出食慾線索與語意色票變數名。

---

## 3. 核心互動與功能規格

### 3.1 實體刻度滑軌（輸入端）
每條滑軌同時支援**一鍵點擊檔位**、**拖曳滑塊**與**滾輪微調**（數值範圍 `0–100`）：
1. **01 想走多遠（`inertia`）**：`願意散步` / `附近就好` / `足不出戶`
2. **02 想吃多罪惡（`lipid`）**：`清淡贖罪` / `家常均衡` / `爆卡放縱`
3. **03 荷包防線（`budget`）**：`銅板求生` / `百元合理` / `發薪放縱`

### 3.2 黑底風味顯示窗（即時反饋）
- **Risograph 食物剪影（`FoodIllustration.vue`）**：隨狀態即時切換輕食沙拉碗、暖湯拉麵、厚切漢堡或經典便當，並透過 GSAP 進行俐落彈跳轉場。
- **暖色 Canvas 風味波（`FlavorDisplayWindow.vue`）**：依油脂與距離變化波形頻率與振幅，動態從 CSS 變數取得羅勒綠、起司黃或焦糖橘色調。

### 3.3 機械音效與出單小票（輸出端）
- **`Web Audio API` 合成音效（`useLabAudio.js`）**：保留滑軌／按鍵棘輪喀噠聲與出餐加壓蒸氣雙音提示，頂部提供實體靜音切換鍵。
- **廚房鋸齒出單小票（`CrystalReportModal.vue`）**：按下「調好了，按下出餐！」後觸發 GSAP 機殼微震與暖色充能閃光，彈出帶燕尾夾、鋸齒邊與條碼紋理的白色出單小票，提供 Google Maps 附近搜尋（`encodeURIComponent` 編碼）與「手氣不好換一道／回去再調一下」。

---

## 4. 元件與資料目錄結構

- `src/App.vue`：主調理機機殼（桌面木紋機身／手機 `100dvh` 掌機）、狀態協調與 GSAP 出餐時間軸。
- `src/components/TactileSlider.vue`：毫米刻度實體滑軌與三段快選按鈕。
- `src/components/FlavorDisplayWindow.vue`：黑底高對比風味視窗與 Canvas 暖色波形。
- `src/components/FoodIllustration.vue`：純 Vue SVG 繪製的 4 款 Risograph 食物插畫。
- `src/components/CrystalReportModal.vue`：燕尾夾鋸齒出單小票與 Google Maps 跳轉。
- `src/composables/useLabAudio.js`：`Web Audio API` 機械音效合成模組。
- `src/data/labConfig.js`：滑軌與檔位設定單一來源。
- `src/data/meals.js`：24 道台灣上班族餐點圖鑑、`crystallizeMeal()` 與 `analyzeCraving()`。
- `src/utils/themeTokens.js`：讀取 `:root` 語意 CSS 變數的工具函式。
