---
name: lunch-reagent-curator
description: >-
  Use this skill when the user wants to add, edit, calibrate, or curate office lunch
  items in the NOON-TUNER database (src/data/meals.js) using natural language.
---

# 午餐配方師（Lunch Reagent Curator）

本 Skill 取代網頁端繁瑣的清單編輯表單，讓「午食調頻機（NOON-TUNER）」的開發者或辦公室成員只要說出餐廳或菜色名稱，就能自動完成三維度座標校準、上班族風格吐槽文案撰寫，並安全寫入 `src/data/meals.js` 與執行資料驗證。

## 步驟 1：理解三維度數值校準量尺（0–100）

新增或校正餐點時，依下列標準換算三個座標值：

1. **想走多遠（`inertia`）**
   - `0–33`（願意散步）：需步行 10–15 分鐘以上、排隊或距離辦公室較遠。
   - `34–66`（附近就好）：公司周邊步行 3–8 分鐘可達的常規店家。
   - `67–100`（足不出戶）：樓下便利商店、辦公室同棟美食街或外送直達。
2. **想吃多罪惡（`lipid`）**
   - `0–33`（清淡贖罪）：生菜沙拉、水煮雞胸、清湯冬粉、素食蔬食。
   - `34–66`（家常均衡）：一般便當、湯麵、水餃鍋貼或家常簡餐。
   - `67–100`（爆卡放縱）：炸物、鹽酥雞、重乳酪漢堡、厚切炸豬排、濃湯拉麵或珍奶配餐。
3. **荷包防線（`budget`）**
   - `0–33`（銅板求生）：約 NT$ 110 以下。
   - `34–66`（百元合理）：約 NT$ 111–210。
   - `67–100`（發薪放縱）：NT$ 211 以上（精緻定食、牛排、高階健康碗等）。

## 步驟 2：撰寫資料欄位與文案風格

每筆資料必須包含以下 9 個欄位：

- `id`：不重複編號（依序遞增，如 `meal-25`）。
- `name`：具體餐點或組合名稱（簡潔有畫面感）。
- `inertia`、`lipid`、`budget`：`0` 到 `100` 的整數。
- `priceLabel`：價位區間字串（例如 `NT$ 120–150`）。
- `comment`：結合台灣上班族生活感與幽默出單口吻的評語（繁體中文、嚴禁 emoji）。
- `sleepRisk`：午後嗜睡警報等級與一句短評（例如 `中高（吃完請補一杯美式）`）。
- `mapQuery`：適合傳入 Google Maps 搜尋的精確關鍵字。
- 隱私邊界：公開倉庫請使用公開店名或料理原型，勿寫入公司內部樓層、私人地址或個人敏感資訊。

## 步驟 3：更新與驗證

1. 讀取並將新項目加入 `src/data/meals.js` 的 `DEFAULT_MEALS` 陣列中，保持原有程式結構與匯出函式不變。
2. 執行驗證腳本檢查欄位完整性、ID 唯一性、數值範圍與禁用 emoji 規範：
   `node .agents/skills/lunch-reagent-curator/scripts/validate-meals.mjs`
   （腳本實作：[validate-meals.mjs](./scripts/validate-meals.mjs)）
3. 執行正式打包驗證，確認前端建置無誤：
   `npm run build`
4. 完成後回報新增的餐點名稱、校準座標與驗證結果。
