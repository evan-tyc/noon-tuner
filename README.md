# 瘋狂營養化學室（Mad Nutrition Lab）

> 每天中午都不知道吃什麼？這不是傳統的轉盤或餐廳清單，而是一座專治上班族選擇困難症的**復古類比午餐煉金實驗室**。

---

## 專案簡介

多數午餐抽籤工具要求使用者先苦苦建立餐廳清單，才能開始隨機抽選；然而真正在辦公室崩潰的瞬間，往往是「連現在想吃清淡還是重口味都說不上來」。

**瘋狂營養化學室**徹底拿掉前置清單管理，邀請你透過轉動三顆黃銅旋鈕——**移動惰性**、**罪惡油脂**與**月底荷包**，觀察示波器波形與總共振指針達到協調狀態後按下釋放鈕，從反應爐中「結晶」出今日的命定午餐檢驗報告，並一鍵在 Google Maps 搜尋附近店家。

---

## 核心特色與玩法說明

1. **無清單感官召喚儀式**：不需預先輸入店家名單，直接靠體感調整三項指標。
2. **觸感黃銅旋鈕（支援滑鼠拖曳、觸控拖曳、滾輪與鍵盤方向鍵）**：
   - **移動惰性（DIAL-A）**：勤勞探險（走路 15 分鐘）到足不出戶（樓下超商／外送）。
   - **罪惡油脂（DIAL-B）**：贖罪清淡（舒肥／清湯）到爆卡放縱（炸物／重口味）。
   - **月底荷包（DIAL-C）**：銅板求生（百元內）到剛發薪水（預算無上限）。
3. **即時 Canvas 示波器 × GSAP 類比共振指針**：轉動旋鈕即時改變合成波形的頻率、振幅與光暈色調，類比錶頭以阻尼彈性動態反應目前共振程度。
4. **GSAP 結晶過場與程式合成機械音效**：按下「啟動結晶釋放」觸發機殼微震、閃光充能與 `Web Audio API` 合成的蒸氣音效（右上角附一鍵靜音開關）。
5. **感熱紙檢驗報告單與 Google Maps 搜尋**：彈出復古感熱紙報告，顯示預估花費、午後嗜睡警報與社畜評語，點擊按鈕即可直接開啟 Google Maps 搜尋附近店家。

---

## 技術棧與架構分工

| 技術項目 | 用途說明 |
| :--- | :--- |
| **Vue 3 + Vite** | 元件化架構（`<script setup>`）與極速靜態建置 |
| **Tailwind CSS v4** | 復古機殼外觀、黃銅金屬質感與響應式版面 |
| **HTML5 Canvas** | 示波器高幀率即時波形與結晶微粒渲染 |
| **GSAP** | 類比共振指針阻尼彈性、結晶時間軸震動與報告彈出動畫 |
| **Web Audio API** | 瀏覽器原生程式合成旋鈕喀噠聲與蒸氣提示音 |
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
    │   ├── BrassKnob.vue
    │   ├── CrystalReportModal.vue
    │   └── OscilloscopePanel.vue
    ├── composables/
    │   └── useLabAudio.js
    └── data/
        └── meals.js
```

---

## 專案專屬 Skill：`lunch-reagent-curator`

為了讓網頁前端保持純粹的無清單儀式感，本專案設計了一個專屬 AI Skill，取代傳統後台 CRUD 管理表單：

- **位置**：[SKILL.md](.agents/skills/lunch-reagent-curator/SKILL.md)
- **功能**：只要對 AI 說出想加入的辦公室周邊餐點（例如：「幫我把公司轉角的『阿婆乾拌麵 75 元』加進午餐實驗室」），AI 就會依量尺校準 `inertia`、`lipid`、`budget` 三維數值、撰寫實驗室吐槽評語，寫入 `src/data/meals.js` 並自動執行驗證腳本：

```bash
# 驗證餐點資料完整性與三維度覆蓋分佈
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

1. 在 GitHub 建立新倉庫後，執行以下指令推送至 `main` 分支：
   ```bash
   git remote add origin <你的-GitHub-倉庫網址>
   git push -u origin main
   ```
2. 進入 GitHub 倉庫的 **Settings → Pages**，將 **Source** 切換為 **GitHub Actions**，等待工作流程完成即可取得線上展示網址。
- 線上展示網址：`https://<你的-GitHub-帳號>.github.io/<你的倉庫名稱>/`（完成推送與啟用 Pages 後即可訪問）。

---

## 開發里程碑

- [x] **階段 1｜地基與規範**：建立收斂版 `spec.md`、`AGENTS.md`、初版 `README.md`、Vue 3 + Tailwind v4 + GSAP 骨架與 GitHub Pages 部署設定
- [x] **階段 2｜核心儀表與互動**：實作黃銅旋鈕、Canvas 示波器、GSAP 共振指針與 24 道台灣上班族餐點運算
- [x] **階段 3｜儀式動畫、音效與報告單**：串接結晶過場時間軸、機械音效與 Google Maps 檢驗報告單
- [x] **階段 4｜專屬 Skill 與線上部署**：設計 `lunch-reagent-curator` Skill、完善說明文件並驗證餐點腳本與正式建置
