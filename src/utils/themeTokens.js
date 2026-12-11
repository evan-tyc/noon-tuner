const TOKEN_FALLBACKS = {
  '--surface-wave-bg': '#12100e',
  '--surface-display': '#181614',
  '--surface-chassis': '#e7e2d8',
  '--border-hardware': '#2a2520',
  '--wood-mid': '#7a5230',
  '--wood-dark': '#58381d',
  '--ink-on-dark': '#faf5ea',
  '--accent-fresh': '#5b8a4e',
  '--accent-warm': '#f2b705',
  '--accent-primary': '#e84e1b',
}

/**
 * 安全讀取 src/style.css 定義之語意設計變數，供 Canvas 與動態繪圖同步取色
 */
export function readThemeColor(tokenName) {
  const fallback = TOKEN_FALLBACKS[tokenName] || TOKEN_FALLBACKS['--accent-primary']
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return fallback
  }
  const value = getComputedStyle(document.documentElement).getPropertyValue(tokenName).trim()
  return value || fallback
}

/**
 * 一次讀取並快取所有 Canvas 與 MorphSVG 所需色票，避免高頻繪圖重複觸發樣式重算
 */
export function readThemePalette() {
  return {
    waveBg: readThemeColor('--surface-wave-bg'),
    displayDark: readThemeColor('--surface-display'),
    chassis: readThemeColor('--surface-chassis'),
    borderHardware: readThemeColor('--border-hardware'),
    woodMid: readThemeColor('--wood-mid'),
    woodDark: readThemeColor('--wood-dark'),
    inkLight: readThemeColor('--ink-on-dark'),
    fresh: readThemeColor('--accent-fresh'),
    warm: readThemeColor('--accent-warm'),
    primary: readThemeColor('--accent-primary'),
    byToken: {
      '--accent-fresh': readThemeColor('--accent-fresh'),
      '--accent-warm': readThemeColor('--accent-warm'),
      '--accent-primary': readThemeColor('--accent-primary'),
    },
  }
}
