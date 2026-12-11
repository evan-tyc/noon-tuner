# 瘋狂營養化學室（Mad Nutrition Lab）

> 每天中午都不知道吃什麼？這不是傳統的轉盤或餐廳清單，而是一座專治上班族選擇困難症的**復古類比午餐煉金實驗室**。

---

## 專案簡介

多數午餐抽籤工具要求使用者先苦苦建立餐廳清單，才能開始隨機抽選；然而真正在辦公室崩潰的瞬間，往往是「連現在想吃清淡還是重口味都說不上來」。

**瘋狂營養化學室**徹底拿掉前置清單管理，邀請你透過轉動三顆黃銅旋鈕——**移動惰性**、**罪惡油脂**與**月底荷包**，觀察示波器波形與總共振指針達到協調狀態後按下釋放鈕，從反應爐中「結晶」出今日的命定午餐檢驗報告，並一鍵在 Google Maps 搜尋附近店家。

---

## 技術棧與架構分工

| 技術項目 | 用途說明 |
| :--- | :--- |
| **Vue 3 + Vite** | 元件化架構與極速建置工具 |
| **Tailwind CSS v4** | 復古機殼外觀、金屬光澤與響應式版面 |
| **HTML5 Canvas** | 示波器即時合成波形渲染 |
| **GSAP** | 類比共振指針阻尼彈性與結晶儀式時間軸動畫 |
| **Web Audio API** | 瀏覽器即時合成旋鈕棘輪聲與蒸氣提示音 |
| **GitHub Actions + Pages** | 自動化建置與靜態網頁部署 |

---

## 專案目錄結構

```text
.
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
    └── style.css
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

## GitHub Pages 線上展示

- 線上網址：待建立遠端倉庫並完成部署後補上（預留於階段 4 驗證更新）。

---

## 開發里程碑

- [x] **階段 1｜地基與規範**：建立收斂版 `spec.md`、`AGENTS.md`、初版 `README.md`、Vue 3 + Tailwind v4 + GSAP 骨架與 GitHub Pages 部署設定
- [ ] **階段 2｜核心儀表與互動**：實作黃銅旋鈕、Canvas 示波器、GSAP 共振指針與 24 道台灣上班族餐點運算
- [ ] **階段 3｜儀式動畫、音效與報告單**：串接結晶過場時間軸、機械音效與 Google Maps 檢驗報告單
- [ ] **階段 4｜專屬 Skill 與線上部署**：設計 `lunch-reagent-curator` Skill、完善說明文件並驗證 GitHub Pages 上線
