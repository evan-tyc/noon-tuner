# AGENTS.md — 午食調頻機（NOON-TUNER）AI 協作守則

本文件規範所有參與「午食調頻機（NOON-TUNER）」開發與維護的 AI 代理與協作者，確保程式碼品質、視覺風格、可維護性與專案交付品質一致。

---

## 1. 專案目標與設計邊界

- **核心定位**：跳脫傳統清單與轉盤的「無清單感官午餐調頻機」決策實驗網頁。
- **功能邊界**：專注單人直覺操作體驗（3 條實體刻度滑軌與快選鍵 → 黑底風味顯示窗 → 鋸齒出單小票與 Google Maps 跳轉）。不在網頁前端實作清單 CRUD 表單或後端 API；餐點擴充一律透過專屬 Skill（`lunch-reagent-curator`）進行。

---

## 2. 目錄結構規約

```text
.
├── .agents/skills/lunch-reagent-curator/
│   ├── SKILL.md                  # 午餐配方師 Skill 定義與校準規範
│   └── scripts/validate-meals.mjs# 餐點圖鑑結構與分佈自動驗證腳本
├── .github/workflows/deploy.yml  # GitHub Pages 自動建置與部署流程
├── index.html                    # 頁面入口、Favicon、viewport-fit=cover 與字型載入
├── package.json                  # 套件與腳本定義（noon-tuner）
├── vite.config.js                # Vite 設定（base: './'）
├── spec.md                       # 正式規格書
├── AGENTS.md                     # 本協作守則
├── README.md                     # 專案說明、維護指南與線上展示文件
└── src/
    ├── App.vue                   # 調頻機主機殼（手機 100dvh／桌面木紋，不直接呼叫 GSAP）
    ├── main.js                   # Vue 應用程式掛載入口
    ├── style.css                 # Tailwind v4 引入與全站語意設計變數（Single Source of Truth）
    ├── components/
    │   ├── TactileSlider.vue     # Draggable + Inertia 重油阻尼慣性滑軌與檔位按鈕
    │   ├── FlavorDisplayWindow.vue# 黑底風味顯示窗、跳錶計價、ScrambleText 與 Canvas 波形
    │   ├── FoodIllustration.vue  # 6 層對稱 MorphSVG 漸變、月底 65 折貼紙與金芒星輝
    │   ├── CrystalReportModal.vue# 半截輕拉出票、DrawSVG 蓋章與瞬時速度甩飛換菜
    │   └── PhysicsBurstOverlay.vue# Physics2D 重力食材碎片與撒金幣雙模式圖層
    ├── composables/
    │   ├── useLabAudio.js        # Web Audio API 機械、出餐與荷包跨區音效合成
    │   └── useServeCeremony.js   # CustomWiggle 出餐震動與充能閃光時間軸
    ├── data/
    │   ├── labConfig.js          # 滑軌與檔位設定單一來源
    │   └── meals.js              # 24 道精選台灣上班族餐點圖鑑與配對／感官函式
    └── utils/
        ├── gsapSetup.js          # GSAP 外掛集中註冊與 CustomWiggle 定義
        └── themeTokens.js        # 一次快取並讀取 CSS 語意變數（readThemePalette）
```

---

## 3. 技術分工紅線（嚴禁混用衝突）

1. **Tailwind CSS v4**：僅負責靜態外觀、響應式佈局（含手機 `100dvh` 掌機模式）與材質邊框。
2. **HTML5 Canvas**：專門負責高頻率重繪的風味波形與微粒；卸載時必須取消 `requestAnimationFrame` 並中斷 `ResizeObserver`。
3. **GSAP**：外掛統一集中於 `src/utils/gsapSetup.js` 註冊，且禁止在 `App.vue` 內直接撰寫動畫細節；所有元件須以 `gsap.context()` 管理並在 `onUnmounted` 呼叫 `ctx.revert()` 完整清理。禁止在同一個 DOM 屬性上同時套用 CSS `transition` 與 GSAP 動畫。
4. **Web Audio API**：僅合成操作喀噠聲與出餐蒸氣雙音；必須在使用者實際點擊或拖動互動後才建立或 `resume()` `AudioContext`，並遵守靜音狀態。

---

## 4. 程式碼、設計變數與安全性規範

- **禁止寫死色碼（Single Source of Truth）**：所有視覺色票一律集中定義於 `src/style.css` 的 `:root` 語意變數（`--surface-*`、`--ink-*`、`--accent-*`、`--wood-*`、`--border-*`）。Vue 元件、SVG 插畫必須引用 `var(--...)`；Canvas 與 `MorphSVG` 腳本須透過 `readThemePalette()` 一次快取讀取變數，不得在元件內散落硬編碼色碼。
- 一律使用 Vue 3 `<script setup>` 語法，保持單一職責與清晰資料流（Props 向下、Emits 向上）。
- 禁止使用 `v-html` 渲染任何動態或外部字串，防止 XSS 風險。
- 開啟 Google Maps 搜尋連結時，料理關鍵字必須經過 `encodeURIComponent()` 編碼，並加上 `rel="noopener noreferrer"`。
- 餐點資料集中於 `src/data/meals.js`，每筆資料須包含完整結構：`id`、`name`、`inertia`、`lipid`、`budget`、`priceLabel`、`comment`、`sleepRisk`、`mapQuery`。
- 公開倉庫中不在 `src/data/meals.js` 寫入個人隱私、公司內部機密地址或未經授權之商業資訊。
- 不在前端程式碼中寫入任何機密金鑰或環境憑證。

---

## 5. 文案與溝通規範

- 全專案文件、註解、Commit 訊息與介面文案一律使用**繁體中文**。
- **全面禁用 emoji**：包含 `README.md`、程式碼註解與所有畫面呈現文字。
- **零規格旁白**：介面顯示給使用者的文字必須直覺、口語且具食慾感，不可出現工程術語或規格說明。

---

## 6. Git 版本控制與部署驗證規則

- 採用語意化 Commit（`chore:`、`feat:`、`refactor:`、`docs:`）推進開發。
- **每次執行 `git commit` 前，必須先執行 `npm run build` 並確認退出碼為 0**，若更動餐點資料亦須執行 `node .agents/skills/lunch-reagent-curator/scripts/validate-meals.mjs` 通過。
- 維持 `vite.config.js` 的 `base: './'`（或確認後的 `/<repo-name>/`），確保 GitHub Actions 部署至 GitHub Pages 後所有靜態資源正常載入。
