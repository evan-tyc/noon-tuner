# 午食調頻機（NOON-TUNER）— 產品與體驗規格書

> 本文件定義「午食調頻機（NOON-TUNER）」的產品定位、互動流程、系統架構與元件規範，主打無清單感官調頻體驗與單一真相來源的可維護設計。

---

## 1. 產品定位與設計哲學

### 1.1 核心問題與切入點
傳統午餐抽籤網頁總要求使用者先輸入餐廳清單，再執行轉盤或拉霸；但上班族每天中午真正的困境往往是「連想吃什麼方向都沒頭緒」。本專案捨棄前置清單管理，打造一台**無清單感官午餐調頻機**：透過點選檔位或拉動三條實體刻度滑軌，從風味顯示窗看見即時對應的食物剪影與口語推論，最後按下實體出餐鍵，列印出今日命定午餐出單小票。

### 1.2 核心體驗原則
- **高食慾暖調視覺**：採用奶油紙桌面（`#F5EFE2`）、霧面米灰機殼（`#E7E2D8`）、胡桃木護條（`#7A5230`）搭配焦糖蕃茄橘（`#E84E1B`）、融化起司黃（`#F2B705`）與清爽羅勒綠（`#5B8A4E`），兼顧精品硬體觸感與飲食溫度。
- **零門檻 3 秒看懂操作**：標題直白點明「今日午餐決策」，操作控制採「**重油阻尼慣性滑軌 ＋ 可直接點選的三段實體檔位鍵**」，搭配黑底高對比「風味顯示窗」呈現 6 層食物漸變與口語風味線索；預設參數（`inertia: 50`、`lipid: 66`、`budget: 50`）讓首次載入即呈完整暖湯拉麵視覺。
- **GSAP 物理與互動演出**：整合 `Draggable` + `InertiaPlugin`、`MorphSVGPlugin`、`ScrambleTextPlugin`、`CustomWiggle`、`Physics2DPlugin` 與 `DrawSVGPlugin`，打造滑順有份量的硬體操控感與出單撕票儀式。
- **手機 `100dvh` 掌機體驗**：手機版（`< 640px`）切換為滿版 `min-h-[100dvh]` 緊湊掌機佈局，一屏納下所有操作控制與安全區留白；桌面版則置中展示奶油紙桌面與胡桃木完整機身。

---

## 2. 系統架構（Single Source of Truth）

為保持專案長期可維護性與主題擴充彈性，架構嚴格依單一真相來源拆分：

1. **語意化設計變數層（`src/style.css` ＋ `src/utils/themeTokens.js`）**
   - 全站所有色票、材質紋理與出單小票樣式集中定義於 `src/style.css` 的 `:root` 語意變數（`--surface-*`、`--ink-*`、`--accent-*`、`--wood-*`、`--border-*`）。
   - `themeTokens.js` 透過 `readThemePalette()` 一次讀取並快取所有 Canvas 與 `MorphSVG` 所需色票，避免高頻重繪重複計算樣式並消除元件硬編碼色碼。
2. **滑軌與預設參數設定層（`src/data/labConfig.js`）**
   - 集中宣告 `INITIAL_PARAMS` 與 `SLIDER_CONFIGS`（包含 `01 想走多遠`、`02 想吃多罪惡`、`03 荷包防線` 與各自三段檔位標籤），主介面透過 `v-for` 動態渲染。
3. **餐點圖鑑與純運算層（`src/data/meals.js`）**
   - 保存 24 道精選台灣上班族餐點（`DEFAULT_MEALS`），包含 `crystallizeMeal()` 距離加權隨機演算法與 `analyzeCraving()` 三維感官分析函式。

---

## 3. 核心互動與功能規格

### 3.1 實體刻度滑軌（輸入端）
每條滑軌同時支援**一鍵點擊檔位**、**拖曳滑塊（重油阻尼不溢界）**、**點擊軌道直達**與**滾輪微調**（數值範圍 `0–100`）：
1. **01 想走多遠（`inertia`）**：`願意散步` / `附近就好` / `足不出戶`
2. **02 想吃多罪惡（`lipid`）**：`清淡贖罪` / `家常均衡` / `爆卡放縱`
3. **03 荷包防線（`budget`）**：`銅板求生` / `百元合理` / `發薪放縱`

### 3.2 黑底風味顯示窗（即時反饋）
- **三維組合標籤與調頻跳字**：即時顯示 `散步/巷口/外送 · 清爽/均衡/爆卡 · 銅板/合理/豪華` 組合標籤與三段口語線索，切換區間時以 `ScrambleTextPlugin` 呈現場景調頻鎖定效果。
- **連續液態變形食物（`FoodIllustration.vue`）**：將輕食碗、便當、拉麵與漢堡統一為 6 層對稱 `<path>`，透過 `MorphSVGPlugin` 隨 `lipid`（`0–100`）進度平滑漸變融合。
- **荷包防線雙極端反差特效**：
  - **月底吃土（`<= 25`）**：食物主體灰階褪色並貼上「月底 65 折」復古標籤、Canvas 波形切換為垂死心電圖（EKG）、亮起「月底警報」並觸發心電圖短警音。
  - **發薪放縱（`>= 75`）**：跨區瞬間由上方拋物線噴發 16 顆立體金幣並觸發收銀機雙音、食物亮起 4 顆旋轉金芒星輝、顯示窗泛出金色光暈與雙軌金波。
  - **跳錶計價器與銅板列**：右上角金額隨滑動滾動跳錶（`NT$ 65–380`），桌面版並顯示 1–5 枚彈性銅板圓點。

### 3.3 機械音效、重力微粒與輕拉出單（輸出端）
- **`Web Audio API` 合成音效（`useLabAudio.js`）**：合成滑軌喀噠聲、出餐加壓蒸氣雙音，以及月底警音與發薪金幣雙音，頂部提供實體靜音切換鍵。
- **出餐物理演出（`useServeCeremony.js` ＋ `PhysicsBurstOverlay.vue`）**：按下出餐鍵後以 `CustomWiggle` 震動機殼並於出票時以 `Physics2DPlugin` 噴發受重力落下的幾何食材碎片。
- **輕拉出票與秒速甩飛換菜（`CrystalReportModal.vue`）**：先於出紙口露出半截紙頭（具橫滑保護與遮罩防誤關），往下輕拉 `42px` 或直接點擊即展開完整出單小票，並以 `DrawSVGPlugin` 現場手繪「準時放飯」印章；展開後提供 Google Maps 附近搜尋（`encodeURIComponent` 編碼），放手時依瞬時速度與位移（`InertiaPlugin.getVelocity`）立即甩飛換下一道。

---

## 4. 元件與資料目錄結構

- `src/App.vue`：純淨主調頻機殼層（手機 `100dvh`／桌面木紋，不直接呼叫 GSAP）。
- `src/components/TactileSlider.vue`：`Draggable + InertiaPlugin` 實體慣性滑軌與三段快選按鈕。
- `src/components/FlavorDisplayWindow.vue`：黑底風味視窗、跳錶計價、`ScrambleText` 跳字與 Canvas 暖色／EKG 波形。
- `src/components/FoodIllustration.vue`：6 層對稱路徑 `MorphSVGPlugin` 連續食物漸變、65 折貼紙與金芒星輝。
- `src/components/CrystalReportModal.vue`：半截輕拉出票、`DrawSVG` 手繪印章與秒速甩飛換菜小票。
- `src/components/PhysicsBurstOverlay.vue`：`Physics2DPlugin` 重力食材碎片與撒金幣雙模式覆蓋層。
- `src/composables/useLabAudio.js`：`Web Audio API` 機械與跨區音效合成模組。
- `src/composables/useServeCeremony.js`：`CustomWiggle` 出餐震動與充能閃光時間軸。
- `src/data/labConfig.js`：滑軌與檔位設定單一來源。
- `src/data/meals.js`：24 道台灣上班族餐點圖鑑、`crystallizeMeal()` 與 `analyzeCraving()`。
- `src/utils/gsapSetup.js`：GSAP 外掛集中註冊與 `CustomWiggle` 定義中心。
- `src/utils/themeTokens.js`：一次快取與讀取 `:root` 語意 CSS 變數的工具函式。
