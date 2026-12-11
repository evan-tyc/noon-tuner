# 午食調頻機（NOON-TUNER）

> 每天中午都不知道吃什麼？這不是傳統的轉盤或餐廳清單，而是一台專治上班族選擇困難症的**暖調實體午餐調頻機**。

- **線上展示**：https://evan-tyc.github.io/noon-tuner/
- **專案倉庫**：https://github.com/evan-tyc/noon-tuner

---

## 專案簡介

多數午餐抽籤工具要求使用者先苦苦建立餐廳清單，才能開始隨機抽選；然而真正在辦公室崩潰的瞬間，往往是「連現在想吃清淡還是重口味都說不上來」。

**午食調頻機（NOON-TUNER）** 徹底拿掉前置清單管理，結合復古精品家電的操作手感與高食慾暖調飲食視覺：點選或拖拉三條實體滑軌——**想走多遠**、**想吃多罪惡**與**荷包防線**，從黑底風味顯示窗即時看見對應的 Risograph 食物剪影與口味線索，按下鮮橘實體出餐鍵後列印出「今日中午就吃這道」廚房出單小票，並一鍵在 Google Maps 搜尋附近店家。

---

## 核心特色與操作體驗

1. **3 秒看懂的無清單調頻機**：打開網頁無需教學，上方直白點明任務，直接點選檔位或拖動滑軌即可決定午餐。
2. **雙軌物理操控（點擊檔位 ＋ 重油阻尼推桿）**：
   - **01 想走多遠**：願意散步 / 附近就好 / 足不出戶
   - **02 想吃多罪惡**：清淡贖罪 / 家常均衡 / 爆卡放縱
   - **03 荷包防線**：銅板求生 / 百元合理 / 發薪放縱
   - 推桿具備重油阻尼慣性滑行（`Draggable + InertiaPlugin`）、不溢界邊框鎖定、點擊軌道直達與滾輪微調。
3. **三維即時顯示窗 × 荷包雙極端反差特效**：
   - 透過 `MorphSVGPlugin` 將輕食碗、便當、拉麵與漢堡化為連續過渡的 6 層路徑，隨「想吃多罪惡」數值即時液態漸變；搭配 `ScrambleTextPlugin` 三維組合標籤跳字與動態跳錶計價器。
   - **月底吃土（`<= 25`）**：食物灰階褪色並啪一聲貼上「月底 65 折」特價貼紙，波形切換為垂死心電圖並伴隨短警音。
   - **發薪放縱（`>= 75`）**：跨區瞬間撒出一波旋轉立體金幣與收銀機叮鈴雙音，食物周圍亮起 4 顆旋轉金芒與金色雙軌波。
4. **輕拉出票、重力微粒與秒速甩飛換菜**：按下「調好了，按下出餐！」觸發 `CustomWiggle` 機殼震動後於出紙口露出半截紙頭，**往下輕拉一點點（或直接點一下）**立即吐出完整小票，伴隨 `Physics2DPlugin` 食材微粒噴發與 `DrawSVGPlugin` 手繪印章；展開後亦可**左右甩飛小票秒速換下一道**。
5. **手機 `100dvh` 一屏掌機體驗**：在手機螢幕上自動展開為貼合視窗高度的掌上調頻機，不需捲動即可單手操作所有控制項；在桌面螢幕則居中呈現奶油紙桌面與胡桃木護條完整機殼。

---

## 技術棧與架構分工

| 技術項目 | 用途說明 |
| :--- | :--- |
| **Vue 3 + Vite** | 元件化架構（`<script setup>`）與靜態建置 |
| **Tailwind CSS v4** | 實體硬體排版、手機 `100dvh` 掌機響應式佈局與語意變數系統 |
| **HTML5 Canvas** | 風味顯示窗即時暖色波形與出餐微粒渲染 |
| **GSAP** | 集中註冊 7 大外掛，驅動慣性推桿、MorphSVG 連續食物變形、ScrambleText 跳字、DrawSVG 蓋章、Physics2D 微粒與甩飛換菜 |
| **Web Audio API** | 瀏覽器原生程式合成滑軌喀噠聲與蒸氣提示音 |
| **GitHub Actions + Pages** | 自動化建置與靜態網頁部署 |

---

## 如何用 Skill 新增與管理午餐菜單

為了讓網頁前端維持純粹的無清單體驗，本專案內建專屬 AI Skill：**`lunch-reagent-curator`**（位於 [SKILL.md](.agents/skills/lunch-reagent-curator/SKILL.md)），用自然語言對話即可自動校準座標、撰寫風味評語並驗證資料格式。

### 1. 觸發方式
- 在支援 `.agents/skills/` 的 AI 開發環境中開啟本專案，直接以自然語言說出想新增或調整的午餐項目即可自動啟用。
- 若使用其他 AI 輔助工具，可直接附上 `.agents/skills/lunch-reagent-curator/SKILL.md` 與 `src/data/meals.js` 進行對話。

### 2. 常見提問範例

- **新增單道餐點**（提供菜名、步行距離感受、口味與價位）：
  > 「幫我把『阿婆古早味控肉飯，走路 5 分鐘、偏油膩、95 元』加入午食調頻機菜單。」
- **批次匯入多道餐點**：
  > 「幫我一次新增這三道午餐：1. 巷口鮮蝦水餃 10 顆 85 元；2. 外送泰式綠咖哩雞飯 175 元；3. 超商和風蕎麥冷麵 79 元。」
- **調整既有菜色或文案**：
  > 「幫我把 `meal-04` 的價位區間更新為 NT$ 165–195，並微調它的荷包防線分數與吐槽評語。」

### 3. 三維度校準對照（`0–100`）

| 維度欄位 | 低區間（`0–33`） | 中區間（`34–66`） | 高區間（`67–100`） |
| :--- | :--- | :--- | :--- |
| `inertia`（想走多遠） | 願意散步（步行 10 分鐘以上） | 附近就好（步行 3–8 分鐘） | 足不出戶（樓下超商或外送） |
| `lipid`（想吃多罪惡） | 清淡贖罪（輕食／水煮／清湯） | 家常均衡（便當／湯麵／鍋貼） | 爆卡放縱（炸物／漢堡／濃湯） |
| `budget`（荷包防線） | 銅板求生（NT$ 110 以下） | 百元合理（NT$ 111–210） | 發薪放縱（NT$ 211 以上） |

### 4. 驗證與更新上線

完成菜單修改後，依序執行驗證與打包即可確保無誤；若推送至 `main` 分支，GitHub Actions 會自動更新線上網站：

```bash
# 1. 驗證必填欄位、ID 唯一性、數值範圍與三維度覆蓋分佈
node .agents/skills/lunch-reagent-curator/scripts/validate-meals.mjs

# 2. 驗證前端正式建置
npm run build
```

> **公開倉庫提醒**：若將客製化菜單推送至公開的 GitHub 倉庫，請使用公開店名或料理原型（如「巷口肉燥乾麵」），避免寫入公司內部樓層、私人地址或個人敏感資訊。

---

## 主題換膚與滑軌客製

本專案採用單一真相來源（Single Source of Truth）設計，若想調整視覺或參數，只需修改單一設定檔：

- **全站換膚**：所有表面色票、文字階調、強調色與 SVG 插畫色彩皆集中於 `src/style.css` 的 `:root` 語意變數（`--surface-*`、`--accent-*`、`--wood-*` 等），並由 `src/utils/themeTokens.js` 的 `readThemePalette()` 統一快取讀取，修改色碼即可讓 Vue 元件、SVG 與 Canvas 波形同步換色。
- **調整滑軌文案或檔位**：滑軌標題、浮水印與三段快選按鈕集中於 `src/data/labConfig.js`。

---

## 專案目錄結構

```text
.
├── .agents/skills/lunch-reagent-curator/
│   ├── SKILL.md
│   └── scripts/validate-meals.mjs
├── .github/workflows/deploy.yml
├── AGENTS.md
├── README.md
├── spec.md
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.vue
    ├── main.js
    ├── style.css
    ├── components/
    │   ├── CrystalReportModal.vue
    │   ├── FlavorDisplayWindow.vue
    │   ├── FoodIllustration.vue
    │   ├── PhysicsBurstOverlay.vue
    │   └── TactileSlider.vue
    ├── composables/
    │   ├── useLabAudio.js
    │   └── useServeCeremony.js
    ├── data/
    │   ├── labConfig.js
    │   └── meals.js
    └── utils/
        ├── gsapSetup.js
        └── themeTokens.js
```

---

## 本機啟動與建置

確認環境已安裝 Node.js（建議 v20 以上）後執行：

```bash
# 1. 安裝相依套件
npm install

# 2. 啟動本機開發伺服器
npm run dev

# 3. 打包正式靜態檔案（輸出至 dist/）
npm run build
```

---

## 自動部署流程

本專案於 `vite.config.js` 設定 `base: './'` 相容靜態子路徑，並透過 `.github/workflows/deploy.yml` 於每次推送至 `main` 分支時自動建置 `dist/` 並部署至 GitHub Pages。
