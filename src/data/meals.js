/**
 * 瘋狂營養化學室（Mad Nutrition Lab）預設台灣上班族午餐圖鑑
 * 座標定義（皆為 0 - 100）：
 * - inertia：移動惰性（0 勤勞走遠，100 足不出戶超商／外送）
 * - lipid：罪惡油脂（0 贖罪清淡，100 爆卡放縱）
 * - budget：月底荷包（0 銅板求生，100 發薪無上限）
 */
export const DEFAULT_MEALS = [
  {
    id: 'meal-01',
    name: '7-11 舒肥雞胸＋無糖豆漿贖罪組',
    inertia: 92,
    lipid: 10,
    budget: 22,
    priceLabel: 'NT$ 89–105',
    comment: '檢驗顯示受試者意志力異常高昂，但蛋白質含量可能導致下午四點準時眼神死。',
    sleepRisk: '極低（保持清醒到下班）',
    mapQuery: '7-ELEVEN 便利商店',
  },
  {
    id: 'meal-02',
    name: '茶葉蛋兩顆配地瓜與黑咖啡',
    inertia: 95,
    lipid: 15,
    budget: 8,
    priceLabel: 'NT$ 65–80',
    comment: '月底求生極限配方！帳面營養看似健康，實則是銀行餘額幫你做的強制斷食。',
    sleepRisk: '極低（咖啡因強制續命）',
    mapQuery: '全家便利商店',
  },
  {
    id: 'meal-03',
    name: '巷口大碗肉燥乾麵＋滷蛋貢丸',
    inertia: 65,
    lipid: 62,
    budget: 18,
    priceLabel: 'NT$ 75–95',
    comment: '台灣上班族最穩定的碳水基石，便宜大碗又快速，吃完瞬間原諒全世界五分鐘。',
    sleepRisk: '中高（碳水暈逐漸湧上）',
    mapQuery: '肉燥乾麵 麵店',
  },
  {
    id: 'meal-04',
    name: '麥當勞雙層牛肉吉事堡套餐加爆',
    inertia: 82,
    lipid: 95,
    budget: 48,
    priceLabel: 'NT$ 155–185',
    comment: '檢測到高濃度多巴胺結晶！上午受的鳥氣，就交給融化起司與薯條來進行酸鹼中和。',
    sleepRisk: '高（建議搭配無糖綠茶）',
    mapQuery: '麥當勞',
  },
  {
    id: 'meal-05',
    name: '鹽酥雞加辣九層塔配大杯珍奶',
    inertia: 88,
    lipid: 98,
    budget: 52,
    priceLabel: 'NT$ 160–210',
    comment: '實驗室警報響起：這份配方完全放棄了午後生產力，建議直接把會議改到明天。',
    sleepRisk: '極高（會議室昏迷警報）',
    mapQuery: '鹽酥雞 珍珠奶茶',
  },
  {
    id: 'meal-06',
    name: '慢走十分鐘的紫米低脂舒肥便當',
    inertia: 14,
    lipid: 16,
    budget: 56,
    priceLabel: 'NT$ 145–175',
    comment: '難得有空走遠又願意善待腸胃的模範樣本，連計步器都要起立替你鼓掌。',
    sleepRisk: '低（精神穩定）',
    mapQuery: '健康餐盒 水煮餐',
  },
  {
    id: 'meal-07',
    name: '遠征巷弄手工清爽鮮蝦大餛飩湯',
    inertia: 22,
    lipid: 24,
    budget: 35,
    priceLabel: 'NT$ 100–125',
    comment: '用雙腳換來的熱呼呼清湯，剛剛好把辦公室冷氣吹出的寒意排出去。',
    sleepRisk: '低（溫和舒適）',
    mapQuery: '鮮蝦大餛飩湯',
  },
  {
    id: 'meal-08',
    name: '排隊名店厚切炸豬排咖哩定食',
    inertia: 18,
    lipid: 88,
    budget: 82,
    priceLabel: 'NT$ 280–360',
    comment: '願意走十分鐘還要排隊的真愛料理！金黃酥脆外皮配上濃郁咖哩，發薪日專屬榮耀。',
    sleepRisk: '極高（飽足感直衝腦門）',
    mapQuery: '日式炸豬排咖哩定食',
  },
  {
    id: 'meal-09',
    name: '精緻鮭魚酪梨夏威夷拌飯 Poke',
    inertia: 28,
    lipid: 28,
    budget: 86,
    priceLabel: 'NT$ 240–320',
    comment: '視覺與荷包同時呈現高雅光澤，適合假裝自己是住在紐約的高階專案經理。',
    sleepRisk: '低（輕盈零負擔）',
    mapQuery: 'Poke 夏威夷拌飯',
  },
  {
    id: 'meal-10',
    name: '超商微波麻婆豆腐燴飯配冰拿鐵',
    inertia: 94,
    lipid: 58,
    budget: 30,
    priceLabel: 'NT$ 115–135',
    comment: '完全不想踏出大門半步的標準解方，微辣醬汁剛好把快睡著的舌頭喚醒。',
    sleepRisk: '中（靠拿鐵苦撐）',
    mapQuery: '7-ELEVEN 便利商店',
  },
  {
    id: 'meal-11',
    name: '外送直達泰式打拋豬飯加半熟荷包蛋',
    inertia: 84,
    lipid: 78,
    budget: 58,
    priceLabel: 'NT$ 150–195',
    comment: '九層塔與魚露香氣極易引發鄰近同事羨慕嫉妒，請小心保護你的半熟蛋黃。',
    sleepRisk: '中高（白飯殺手注意）',
    mapQuery: '泰式打拋豬飯',
  },
  {
    id: 'meal-12',
    name: '外送奢華炙燒和牛丼飯雙倍肉量',
    inertia: 86,
    lipid: 85,
    budget: 94,
    priceLabel: 'NT$ 340–450',
    comment: '極度懶散卻又極度富有的神祕配方，不用流一滴汗就把頂級油脂送到辦公桌前。',
    sleepRisk: '高（幸福到不想開電腦）',
    mapQuery: '炙燒牛丼 燒肉丼',
  },
  {
    id: 'meal-13',
    name: '外送高檔有機溫沙拉配冷壓果汁',
    inertia: 85,
    lipid: 12,
    budget: 88,
    priceLabel: 'NT$ 270–350',
    comment: '用新台幣買回自由與輕盈的典型範例，雖然很貴，但咬下去都是自律的清脆聲。',
    sleepRisk: '極低（思路極致清晰）',
    mapQuery: '溫沙拉 健康碗',
  },
  {
    id: 'meal-14',
    name: '公司附近自助餐三菜一主菜經濟配',
    inertia: 52,
    lipid: 48,
    budget: 26,
    priceLabel: 'NT$ 90–115',
    comment: '菜色完全取決於夾菜瞬間的直覺反應，記得避開看起來在發光的茄子。',
    sleepRisk: '中（正常上班族水平）',
    mapQuery: '自助餐 便當',
  },
  {
    id: 'meal-15',
    name: '傳統滷雞腿便當配半顆鹹蛋與菜脯',
    inertia: 58,
    lipid: 66,
    budget: 38,
    priceLabel: 'NT$ 110–130',
    comment: '經典不敗的台灣辦公桌能量結晶，雞腿咬下去那刻才感覺自己真正下樓放風了。',
    sleepRisk: '中高（標準午休想睡節奏）',
    mapQuery: '雞腿便當',
  },
  {
    id: 'meal-16',
    name: '現煮鴨肉冬粉配燙青菜不加肉燥',
    inertia: 48,
    lipid: 30,
    budget: 32,
    priceLabel: 'NT$ 95–120',
    comment: '當你既不想吃得太寒酸、又怕下午小腹凸出時的折衷智慧結晶。',
    sleepRisk: '低（消化負擔輕）',
    mapQuery: '鴨肉冬粉',
  },
  {
    id: 'meal-17',
    name: '散步挖掘的巷弄老店清燉牛肉麵',
    inertia: 25,
    lipid: 42,
    budget: 64,
    priceLabel: 'NT$ 170–210',
    comment: '願意花十五分鐘換一碗醇厚牛骨清湯，湯頭裡漂浮著對生活品質最後的堅持。',
    sleepRisk: '中（喝完熱湯微醺感）',
    mapQuery: '清燉牛肉麵',
  },
  {
    id: 'meal-18',
    name: '遠處市場隱藏版控肉飯加筍絲白菜滷',
    inertia: 15,
    lipid: 92,
    budget: 24,
    priceLabel: 'NT$ 85–110',
    comment: '極致性價比的重油狂歡！走這麼遠就是為了那塊入口即化的肥瘦三層肉。',
    sleepRisk: '極高（建議午睡二十分鐘）',
    mapQuery: '控肉飯 爌肉飯',
  },
  {
    id: 'meal-19',
    name: '走路十分鐘才吃到的越式牛肉河粉',
    inertia: 32,
    lipid: 22,
    budget: 46,
    priceLabel: 'NT$ 135–165',
    comment: '擠上檸檬與生辣椒的那一秒，早上的煩躁專案彷彿也被酸辣湯頭淨化了一半。',
    sleepRisk: '低（微酸開胃很提神）',
    mapQuery: '越式牛肉河粉',
  },
  {
    id: 'meal-20',
    name: '現煎鐵板牛排配雙蛋與黑胡椒鐵板麵',
    inertia: 38,
    lipid: 90,
    budget: 78,
    priceLabel: 'NT$ 240–320',
    comment: '身上會帶一點鐵板奶油香回辦公室，但沒關係，吃飽的人最大聲。',
    sleepRisk: '極高（鐵板麵後遺症）',
    mapQuery: '鐵板牛排',
  },
  {
    id: 'meal-21',
    name: '連鎖鍋貼十顆配酸辣湯與無糖麥茶',
    inertia: 62,
    lipid: 72,
    budget: 28,
    priceLabel: 'NT$ 95–115',
    comment: '底皮一定要焦脆才合格，十顆下肚剛好精準填滿中午一小時的空虛感。',
    sleepRisk: '中高（油脂與澱粉雙重奏）',
    mapQuery: '八方雲集 鍋貼',
  },
  {
    id: 'meal-22',
    name: '商辦地下街綜合握壽司與茶碗蒸',
    inertia: 60,
    lipid: 26,
    budget: 72,
    priceLabel: 'NT$ 220–290',
    comment: '冷氣很強、動作很快、身上沒油煙味，下午一點準時見客戶也不怕失禮的優雅配方。',
    sleepRisk: '極低（清爽俐落）',
    mapQuery: '壽司 日式料理',
  },
  {
    id: 'meal-23',
    name: '特濃豚骨叉燒拉麵加溏心蛋與替玉',
    inertia: 34,
    lipid: 84,
    budget: 76,
    priceLabel: 'NT$ 250–310',
    comment: '把整個上午累積的委屈熬進乳白濃湯裡，加麵就是對生活不屈服的宣言。',
    sleepRisk: '極高（湯喝完必想睡）',
    mapQuery: '豚骨拉麵',
  },
  {
    id: 'meal-24',
    name: '街角素食自助餐五穀飯與滷豆包',
    inertia: 42,
    lipid: 20,
    budget: 20,
    priceLabel: 'NT$ 75–95',
    comment: '意外省錢又溫和的實驗結晶，偶爾讓腸胃放個特休假也不錯。',
    sleepRisk: '極低（身體輕快）',
    mapQuery: '素食自助餐',
  },
]

function distance3D(a, b) {
  const di = a.inertia - b.inertia
  const dl = a.lipid - b.lipid
  const db = a.budget - b.budget
  return Math.sqrt(di * di + dl * dl + db * db)
}

/**
 * 計算三顆旋鈕目前的總共振指數（58 - 99）
 * 維持寬容的綠燈可反應門檻，讓玩家自由測試各種極端組合而不卡關
 */
export function computeResonance(params) {
  let minDistance = Infinity
  for (const meal of DEFAULT_MEALS) {
    const dist = distance3D(params, meal)
    if (dist < minDistance) {
      minDistance = dist
    }
  }

  // 最大可能距離約 173.2；將最近距離轉換為 58~99 分的共振反應值
  const normalized = Math.max(0, 1 - minDistance / 85)
  const value = Math.round(58 + normalized * 41)
  const isLocked = value >= 58
  const isPeak = value >= 90

  let stageText = '穩定共振區 // 可隨時結晶'
  if (isPeak) {
    stageText = '黃金高能共振 // 特徵樣本吻合'
  } else if (value < 70) {
    stageText = '微弱混合態 // 仍可強制釋放'
  }

  return {
    value,
    isLocked,
    isPeak,
    stageText,
  }
}

/**
 * 依據三顆旋鈕數值進行距離權重隨機結晶
 * 避免相同設定死板重複，同時確保貼合當下體感
 */
export function crystallizeMeal(params, lastMealId = null) {
  const ranked = DEFAULT_MEALS.map((meal) => ({
    meal,
    dist: distance3D(params, meal),
  })).sort((a, b) => a.dist - b.dist)

  let candidates = ranked.slice(0, 4)
  if (lastMealId) {
    const filtered = candidates.filter((item) => item.meal.id !== lastMealId)
    if (filtered.length > 0) {
      candidates = filtered
    }
  }

  const weights = candidates.map((item) => 1 / (item.dist * item.dist + 120))
  const totalWeight = weights.reduce((sum, w) => sum + w, 0)
  let roll = Math.random() * totalWeight

  for (let i = 0; i < candidates.length; i += 1) {
    roll -= weights[i]
    if (roll <= 0) {
      return candidates[i].meal
    }
  }

  return candidates[0].meal
}

/**
 * 將三維度滑軌數值轉換為即時食慾線索與語意設計變數名稱（不寫死任何色碼）
 */
export function analyzeCraving({ inertia, lipid, budget }) {
  let moodKey = 'bento'
  let moodBadge = '經典台灣飽足感'
  let accentToken = '--accent-warm'
  let badgeTextToken = '--surface-display'

  if (lipid <= 35) {
    moodKey = 'healthy'
    moodBadge = '清爽無負擔'
    accentToken = '--accent-fresh'
    badgeTextToken = '--ink-on-accent'
  } else if (lipid >= 70) {
    moodKey = 'burger'
    moodBadge = '熱量多巴胺爆擊'
    accentToken = '--accent-primary'
    badgeTextToken = '--ink-on-accent'
  } else if (inertia <= 42) {
    moodKey = 'ramen'
    moodBadge = '散步探店熱湯系'
    accentToken = '--accent-warm'
    badgeTextToken = '--surface-display'
  }

  const distText =
    inertia <= 33
      ? '願意散步挖寶'
      : inertia <= 66
        ? '公司周邊速戰速決'
        : '足不出戶樓下或外送'

  const flavorText =
    lipid <= 33
      ? '低油清爽不罪惡'
      : lipid <= 66
        ? '有菜有肉剛剛好'
        : '酥脆濃郁重口味'

  const budgetHint =
    budget <= 33
      ? 'NT$ 65–110'
      : budget <= 66
        ? 'NT$ 110–200'
        : 'NT$ 210–380'

  return {
    moodKey,
    moodBadge,
    accentToken,
    badgeTextToken,
    budgetHint,
    sensoryClue: `${flavorText} · ${distText}`,
  }
}
