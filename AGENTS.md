# AGENTS.md — 瘋狂營養化學室 AI 協作守則

本文件規範所有參與「瘋狂營養化學室（Mad Nutrition Lab）」開發與維護的 AI 代理與協作者，確保程式碼品質、視覺風格與作業交付標準一致。

---

## 1. 專案目標與設計邊界

- **核心定位**：跳脫傳統清單與轉盤的「無清單感官召喚儀式」午餐決策實驗網頁。
- **功能邊界**：專注單人實驗體驗（3 顆黃銅旋鈕 → 示波器與總共振指針 → 結晶報告單與 Google Maps 跳轉）。不在網頁前端實作清單 CRUD 表單或後端 API；餐點擴充一律透過階段 4 設計的專案專屬 Skill 進行。

---

## 2. 目錄結構規約

```text
.
├── .agents/skills/lunch-reagent-curator/
│   ├── SKILL.md                  # 午餐配方師 Skill 定義與校準規範
│   └── scripts/validate-meals.mjs# 餐點圖鑑結構與分佈自動驗證腳本
├── .github/workflows/deploy.yml  # GitHub Pages 自動建置與部署流程
├── index.html                    # 頁面入口與字型載入
├── package.json                  # 套件與腳本定義
├── vite.config.js                # Vite 設定（base: './'）
├── spec.md                       # 第一性原理收斂版 MVP 規格書
├── AGENTS.md                     # 本協作守則
├── README.md                     # 專案說明與線上展示文件
└── src/
    ├── App.vue                   # 主機殼、全局狀態與結晶釋放協調
    ├── main.js                   # Vue 應用程式掛載入口
    ├── style.css                 # Tailwind v4 引入與復古實驗室色票變數
    ├── components/
    │   ├── BrassKnob.vue         # 可拖曳／滾輪旋轉的黃銅旋鈕
    │   ├── OscilloscopePanel.vue # Canvas 示波器與 GSAP 共振指針
    │   └── CrystalReportModal.vue# 感熱紙報告單與 Google Maps 跳轉
    ├── composables/
    │   └── useLabAudio.js        # Web Audio API 程式合成機械音效
    └── data/
        └── meals.js              # 24 道精選台灣上班族餐點圖鑑與配對函式
```

---

## 3. 技術分工紅線（嚴禁混用衝突）

1. **Tailwind CSS v4**：僅負責靜態外觀、機殼質感、金屬邊框陰影與響應式佈局。
2. **HTML5 Canvas**：專門負責高頻率重繪的示波器連續波形與微粒；卸載時必須取消 `requestAnimationFrame`。
3. **GSAP**：專門負責類比指針的阻尼彈性擺動與按下釋放鈕後的結晶儀式時間軸；禁止在同一個 DOM 屬性上同時套用 CSS `transition` 與 GSAP 動畫。元件 `onUnmounted` 時須清理未完成的 tween 或 timeline。
4. **Web Audio API**：僅合成旋鈕「喀噠」聲與釋放「蒸氣」聲；必須在使用者實際點擊或拖曳互動後才建立或 `resume()` `AudioContext`，並遵守靜音狀態。

---

## 4. 程式碼與安全性規範

- 一律使用 Vue 3 `<script setup>` 語法，保持單一職責與清晰資料流（Props 向下、Emits 向上）。
- 禁止使用 `v-html` 渲染任何動態或外部字串，防止 XSS 風險。
- 開啟 Google Maps 搜尋連結時，料理關鍵字必須經過 `encodeURIComponent()` 編碼，並加上 `rel="noopener noreferrer"`。
- 餐點資料集中於 `src/data/meals.js`，每筆資料須包含完整結構：`id`、`name`、`inertia`、`lipid`、`budget`、`priceLabel`、`comment`、`sleepRisk`、`mapQuery`。
- 不在前端程式碼中寫入任何機密金鑰或環境憑證。

---

## 5. 文案與溝通規範

- 全專案文件、註解、Commit 訊息與介面文案一律使用**繁體中文**。
- **全面禁用 emoji**：包含 `README.md`、程式碼註解與所有畫面呈現文字。
- **零規格旁白**：介面顯示給使用者的文字必須符合「瘋狂營養化學室」世界觀，不可出現工程術語或規格說明（例如禁止在畫面上寫「此處使用 GSAP 模擬」）。

---

## 6. Git 版本控制與部署驗證規則

- 採用四階段漸進式開發，每完成一個階段即停下來驗證並提交對應的語意化 Commit（`chore:`、`feat:`、`docs:`）。
- **每次執行 `git commit` 前，必須先執行 `npm run build` 並確認退出碼為 0**，確保不會將無法打包的程式碼推上 `main` 分支。
- 維持 `vite.config.js` 的 `base: './'`（或確認後的 `/<repo-name>/`），確保 GitHub Actions 部署至 GitHub Pages 後所有靜態資源正常載入。
