# 午食調頻機（NOON-TUNER）

> 每天中午都不知道吃什麼？這不是傳統的轉盤或餐廳清單，而是一台專治上班族選擇困難症的**暖調實體午餐調頻機**。

---

## 專案簡介

多數午餐抽籤工具要求使用者先苦苦建立餐廳清單，才能開始隨機抽選；然而真正在辦公室崩潰的瞬間，往往是「連現在想吃清淡還是重口味都說不上來」。

**午食調頻機（NOON-TUNER）** 徹底拿掉前置清單管理，結合復古精品家電的操作手感與高食慾暖調飲食視覺：點選或拖拉三條實體滑軌——**想走多遠**、**想吃多罪惡**與**荷包防線**，從黑底風味顯示窗即時看見對應的 Risograph 食物剪影與口味線索，按下鮮橘實體出餐鍵後列印出「今日中午就吃這道」廚房出單小票，並一鍵在 Google Maps 搜尋附近店家。

---

## 核心特色與玩法說明

1. **3 秒看懂的無清單調頻機**：打開網頁無需教學，上方直白點明任務，直接點選檔位或拖動滑軌即可決定午餐。
2. **雙軌直覺操控（點擊檔位 ＋ 刻度滑軌）**：
   - **01 想走多遠**：願意散步 / 附近就好 / 足不出戶
   - **02 想吃多罪惡**：清淡贖罪 / 家常均衡 / 爆卡放縱
   - **03 荷包防線**：銅板求生 / 百元合理 / 發薪放縱
   - 同時支援滑鼠拖動、觸控滑動與滑鼠滾輪微調。
3. **高食慾暖調風味顯示窗**：結合純 SVG 繪製的 4 款 Risograph 食物插畫（輕食碗、拉麵、厚切漢堡、台灣便當）與動態取色的 Canvas 暖色風味波，即時呈現當下的口味與價位推論。
4. **出單小票與 Google Maps 搜尋**：按下「調好了，按下出餐！」觸發 GSAP 震動充能動畫與 `Web Audio API` 合成機械音效，彈出帶燕尾夾與鋸齒邊的白色廚房出單小票，可一鍵搜尋附近店家或換一道重抽。
5. **手機 `100dvh` 一屏掌機體驗**：在手機螢幕上自動展開為貼合視窗高度的掌上調頻機，不需捲動即可單手操作所有控制項；在桌面螢幕則居中呈現奶油紙桌面與胡桃木護條完整機殼。

---

## 技術棧與架構分工

| 技術項目 | 用途說明 |
| :--- | :--- |
| **Vue 3 + Vite** | 元件化架構（`<script setup>`）與靜態建置 |
| **Tailwind CSS v4** | 實體硬體排版、手機 `100dvh` 掌機響應式佈局與語意變數系統 |
| **HTML5 Canvas** | 風味顯示窗即時暖色波形與出餐微粒渲染 |
| **GSAP** | 食物插畫切換彈跳、出餐震動時間軸與小票滑出動畫 |
| **Web Audio API** | 瀏覽器原生程式合成滑軌喀噠聲與蒸氣提示音 |
| **GitHub Actions + Pages** | 自動化建置與靜態網頁部署 |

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
    │   └── TactileSlider.vue
    ├── composables/
    │   └── useLabAudio.js
    ├── data/
    │   ├── labConfig.js
    │   └── meals.js
    └── utils/
        └── themeTokens.js
```

---

## 課後維護與快速迭代指南

本專案採用「單一真相來源」設計，課程結束後只需修改對應的單一檔案即可安全迭代：

1. **一鍵全站換膚**：所有表面、文字、強調色與插畫顏色皆集中於 `src/style.css` 的 `:root` 語意變數（`--surface-*`、`--accent-*` 等），修改色碼即可讓 Vue 元件、SVG 與 Canvas 同步換色。
2. **調整滑軌文案或新增維度**：滑軌標題、浮水印與三段快選按鈕皆集中於 `src/data/labConfig.js`，不需修改 UI 模板結構。
3. **擴充餐廳與菜色（專屬 Skill：`lunch-reagent-curator`）**：
   - 位置：[SKILL.md](.agents/skills/lunch-reagent-curator/SKILL.md)
   - 只要對 AI 說出想加入的辦公室周邊餐點，AI 就會依量尺校準三維座標並寫入 `src/data/meals.js`，再執行驗證腳本確認格式無誤：
   ```bash
   node .agents/skills/lunch-reagent-curator/scripts/validate-meals.mjs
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

## GitHub Pages 部署與線上展示

本專案已於 `vite.config.js` 設定 `base: './'` 並備妥 `.github/workflows/deploy.yml`：

1. 在 GitHub 建立名為 `noon-tuner` 的 **Public** 公開倉庫（免費帳號之私人倉庫無法啟用 GitHub Pages）。
2. 執行以下指令推送至 `main` 分支：
   ```bash
   git remote add origin <你的-GitHub-倉庫網址>
   git push -u origin main
   ```
3. 進入 GitHub 倉庫的 **Settings → Pages → Build and deployment**，將 **Source** 切換為 **GitHub Actions**，等待工作流程完成即可取得線上展示網址。
- 線上展示網址：`https://<你的-GitHub-帳號>.github.io/noon-tuner/`（完成推送與啟用 Pages 後即可訪問）。

---

## 開發里程碑

- [x] **階段 1｜地基與規範**：建立規格書、`AGENTS.md`、`README.md`、Vue 3 + Tailwind v4 + GSAP 骨架與 GitHub Pages 部署設定
- [x] **階段 2｜核心儀表與互動**：建立 24 道台灣上班族餐點圖鑑與核心運算
- [x] **階段 3｜儀式動畫、音效與報告單**：串接 GSAP 出餐時間軸、機械音效與 Google Maps 跳轉
- [x] **階段 4｜專屬 Skill、品牌升級與上架整備**：設計 `lunch-reagent-curator` Skill、重塑暖調實體「午食調頻機（NOON-TUNER）」、統一語意變數、支援手機 `100dvh` 並完成上架前檢核
