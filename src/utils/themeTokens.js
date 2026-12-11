/**
 * 安全讀取 src/style.css 定義之語意設計變數，供 Canvas 與動態繪圖同步取色
 */
export function readThemeColor(tokenName, fallback = '#e84e1b') {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return fallback
  }
  const value = getComputedStyle(document.documentElement).getPropertyValue(tokenName).trim()
  return value || fallback
}
