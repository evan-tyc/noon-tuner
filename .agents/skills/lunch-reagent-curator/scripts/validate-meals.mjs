import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const mealsUrl = new URL('../../../../src/data/meals.js', import.meta.url)
const { DEFAULT_MEALS } = await import(mealsUrl.href)

const REQUIRED_FIELDS = [
  'id',
  'name',
  'inertia',
  'lipid',
  'budget',
  'priceLabel',
  'comment',
  'sleepRisk',
  'mapQuery',
]

// 偵測常見 emoji Unicode 區段，確保符合全專案禁用 emoji 規範
const EMOJI_REGEX = /\p{Extended_Pictographic}/u

const errors = []
const seenIds = new Set()

if (!Array.isArray(DEFAULT_MEALS) || DEFAULT_MEALS.length === 0) {
  console.error('錯誤：DEFAULT_MEALS 必須為非空陣列。')
  process.exit(1)
}

const distribution = {
  inertia: { low: 0, mid: 0, high: 0 },
  lipid: { low: 0, mid: 0, high: 0 },
  budget: { low: 0, mid: 0, high: 0 },
}

function recordBand(key, val) {
  if (val <= 33) distribution[key].low += 1
  else if (val <= 66) distribution[key].mid += 1
  else distribution[key].high += 1
}

DEFAULT_MEALS.forEach((meal, idx) => {
  const label = `第 ${idx + 1} 筆（${meal?.id || '未知 ID'}）`

  for (const field of REQUIRED_FIELDS) {
    if (!(field in meal)) {
      errors.push(`${label} 缺少必填欄位：${field}`)
    }
  }

  if (typeof meal.id !== 'string' || meal.id.trim() === '') {
    errors.push(`${label} id 必須為非空字串`)
  } else if (seenIds.has(meal.id)) {
    errors.push(`${label} id 重複：${meal.id}`)
  } else {
    seenIds.add(meal.id)
  }

  for (const strField of ['name', 'priceLabel', 'comment', 'sleepRisk', 'mapQuery']) {
    const val = meal[strField]
    if (typeof val !== 'string' || val.trim() === '') {
      errors.push(`${label} ${strField} 必須為非空字串`)
    } else if (EMOJI_REGEX.test(val)) {
      errors.push(`${label} ${strField} 不可包含 emoji`)
    }
  }

  for (const numField of ['inertia', 'lipid', 'budget']) {
    const val = meal[numField]
    if (typeof val !== 'number' || Number.isNaN(val) || val < 0 || val > 100) {
      errors.push(`${label} ${numField} 必須為 0 到 100 之間的數字`)
    } else {
      recordBand(numField, val)
    }
  }
})

if (errors.length > 0) {
  console.error('餐點圖鑑驗證失敗，共發現以下問題：')
  for (const err of errors) {
    console.error(`- ${err}`)
  }
  process.exit(1)
}

console.log(`驗證通過：共 ${DEFAULT_MEALS.length} 道餐點全部符合規格（來源：${resolve(mealsUrl.pathname)}）。`)
console.log(
  `維度覆蓋統計 -> 移動惰性(低/中/高): ${distribution.inertia.low}/${distribution.inertia.mid}/${distribution.inertia.high} | ` +
    `罪惡油脂(低/中/高): ${distribution.lipid.low}/${distribution.lipid.mid}/${distribution.lipid.high} | ` +
    `月底荷包(低/中/高): ${distribution.budget.low}/${distribution.budget.mid}/${distribution.budget.high}`
)
