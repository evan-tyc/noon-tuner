<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { gsap } from '../utils/gsapSetup.js'
import { readThemeColor } from '../utils/themeTokens.js'

const props = defineProps({
  lipid: {
    type: Number,
    required: true,
  },
  budgetTier: {
    type: String,
    default: 'normal',
  },
})

const svgRef = ref(null)
const dishGroupRef = ref(null)
const bgRef = ref(null)
const baseRef = ref(null)
const rimRef = ref(null)
const top1Ref = ref(null)
const top2Ref = ref(null)
const top3Ref = ref(null)
const discountTagRef = ref(null)
const sparkleGroupRef = ref(null)
const sparkleRefs = ref([])

// 4 階段標準對稱閉合路徑：輕食沙拉碗 -> 經典便當 -> 暖湯拉麵 -> 爆卡厚切漢堡
const STAGES = {
  healthy: {
    bg: 'M 61,64 A 44,44 0 1,0 149,64 A 44,44 0 1,0 61,64 Z',
    base: 'M 38,68 C 38,104 142,104 142,68 Z',
    rim: 'M 38,68 A 52,13 0 1,0 142,68 A 52,13 0 1,0 38,68 Z',
    top1: 'M 60,56 A 14,14 0 1,0 88,56 A 14,14 0 1,0 60,56 Z',
    top2: 'M 92,54 A 13,13 0 1,0 118,54 A 13,13 0 1,0 92,54 Z',
    top3: 'M 54,60 Q 72,42 90,60 Q 108,42 126,60 Q 108,68 90,64 Q 72,68 54,60 Z',
  },
  bento: {
    bg: 'M 48,26 L 136,26 Q 148,26 148,38 L 148,94 Q 148,106 136,106 L 48,106 Q 36,106 36,94 L 36,38 Q 36,26 48,26 Z',
    base: 'M 34,42 Q 34,32 44,32 L 136,32 Q 146,32 146,42 L 146,96 Q 146,106 136,106 L 44,106 Q 34,106 34,96 Z',
    rim: 'M 42,40 L 84,40 L 84,98 L 42,98 Z',
    top1: 'M 48,69 A 15,15 0 1,0 78,69 A 15,15 0 1,0 48,69 Z',
    top2: 'M 96,46 L 134,46 L 134,66 L 96,66 Z',
    top3: 'M 96,74 L 134,74 L 134,94 L 96,94 Z',
  },
  ramen: {
    bg: 'M 30,58 A 42,42 0 1,0 114,58 A 42,42 0 1,0 30,58 Z',
    base: 'M 36,64 C 36,108 144,108 144,64 Z',
    rim: 'M 36,64 A 54,14 0 1,0 144,64 A 54,14 0 1,0 36,64 Z',
    top1: 'M 96,60 A 12,12 0 1,0 120,60 A 12,12 0 1,0 96,60 Z',
    top2: 'M 54,54 Q 72,44 88,54 Q 88,68 72,68 Q 54,68 54,54 Z',
    top3: 'M 112,20 L 156,52 L 152,57 L 108,25 Z',
  },
  burger: {
    bg: 'M 64,66 A 44,44 0 1,0 152,66 A 44,44 0 1,0 64,66 Z',
    base: 'M 44,88 L 136,88 L 130,104 Q 128,110 90,110 Q 52,110 50,104 Z',
    rim: 'M 40,72 Q 40,68 46,68 L 134,68 Q 140,68 140,72 L 140,83 Q 140,87 134,87 L 46,87 Q 40,87 40,83 Z',
    top1: 'M 44,58 C 44,24 136,24 136,58 Z',
    top2: 'M 62,72 L 84,88 L 104,72 Z',
    top3: 'M 40,61 Q 56,54 72,61 Q 88,68 104,61 Q 120,54 138,61 L 138,67 Q 120,61 104,67 Q 88,73 72,67 Q 56,61 40,67 Z',
  },
}

const SPARKLES = [
  { cx: 28, cy: 28, scale: 1 },
  { cx: 154, cy: 26, scale: 0.85 },
  { cx: 24, cy: 100, scale: 0.75 },
  { cx: 156, cy: 102, scale: 0.95 },
]

let ctx = null
let morphTimeline = null
let sparkleTween = null

function setSparkleRef(el, idx) {
  if (el) sparkleRefs.value[idx] = el
}

function buildPalette() {
  return {
    fresh: readThemeColor('--accent-fresh', '#5b8a4e'),
    warm: readThemeColor('--accent-warm', '#f2b705'),
    primary: readThemeColor('--accent-primary', '#e84e1b'),
    woodMid: readThemeColor('--wood-mid', '#7a5230'),
    woodDark: readThemeColor('--wood-dark', '#58381d'),
    inkLight: readThemeColor('--ink-on-dark', '#faf5ea'),
    displayDark: readThemeColor('--surface-display', '#181614'),
    chassis: readThemeColor('--surface-chassis', '#e7e2d8'),
  }
}

function scrubToLipid(val) {
  if (!morphTimeline) return
  const targetProgress = Math.min(1, Math.max(0, val / 100))
  gsap.to(morphTimeline, {
    progress: targetProgress,
    duration: 0.14,
    ease: 'power2.out',
    overwrite: 'auto',
  })
}

function syncBudgetVisuals(tier) {
  if (!sparkleGroupRef.value) return
  if (sparkleTween) {
    sparkleTween.kill()
    sparkleTween = null
  }
  const sparkleTargets = sparkleRefs.value.filter(Boolean)

  if (dishGroupRef.value) {
    if (tier === 'broke') {
      gsap.to(dishGroupRef.value, {
        filter: 'grayscale(0.88) contrast(0.92) brightness(0.9)',
        scale: 0.95,
        duration: 0.28,
        transformOrigin: '50% 50%',
        overwrite: 'auto',
      })
    } else if (tier === 'rich') {
      gsap.to(dishGroupRef.value, {
        filter: 'grayscale(0) contrast(1.06) brightness(1.05)',
        scale: 1.04,
        duration: 0.28,
        transformOrigin: '50% 50%',
        overwrite: 'auto',
      })
    } else {
      gsap.to(dishGroupRef.value, {
        filter: 'grayscale(0) contrast(1) brightness(1)',
        scale: 1,
        duration: 0.24,
        transformOrigin: '50% 50%',
        overwrite: 'auto',
      })
    }
  }

  if (discountTagRef.value) {
    if (tier === 'broke') {
      gsap.fromTo(
        discountTagRef.value,
        { scale: 1.5, opacity: 0, rotation: -22 },
        {
          scale: 1,
          opacity: 1,
          rotation: -10,
          duration: 0.3,
          ease: 'back.out(2)',
          transformOrigin: '50% 50%',
          overwrite: 'auto',
        }
      )
    } else {
      gsap.to(discountTagRef.value, {
        scale: 0.5,
        opacity: 0,
        duration: 0.16,
        overwrite: 'auto',
      })
    }
  }

  if (tier === 'rich') {
    gsap.to(sparkleTargets, {
      opacity: 1,
      scale: 1,
      duration: 0.32,
      stagger: 0.06,
      ease: 'back.out(2)',
      overwrite: 'auto',
    })
    sparkleTween = gsap.to(sparkleTargets, {
      rotation: 360,
      duration: 4.5,
      repeat: -1,
      ease: 'none',
      transformOrigin: '50% 50%',
    })
  } else {
    gsap.to(sparkleTargets, {
      opacity: 0,
      scale: 0,
      duration: 0.2,
      overwrite: 'auto',
    })
  }
}

watch(
  () => props.lipid,
  (val) => {
    scrubToLipid(val)
  }
)

watch(
  () => props.budgetTier,
  (tier) => {
    syncBudgetVisuals(tier)
  }
)

onMounted(() => {
  ctx = gsap.context(() => {
    const c = buildPalette()

    gsap.set(bgRef.value, { fill: c.fresh })
    gsap.set(baseRef.value, { fill: c.inkLight, stroke: c.displayDark })
    gsap.set(rimRef.value, { fill: c.chassis, stroke: c.displayDark })
    gsap.set(top1Ref.value, { fill: c.warm, stroke: c.displayDark })
    gsap.set(top2Ref.value, { fill: c.primary, stroke: c.displayDark })
    gsap.set(top3Ref.value, { fill: c.fresh, stroke: c.displayDark })

    morphTimeline = gsap.timeline({ paused: true, defaults: { duration: 1, ease: 'none' } })

    morphTimeline
      .to(bgRef.value, { morphSVG: STAGES.bento.bg, fill: c.warm }, 0)
      .to(baseRef.value, { morphSVG: STAGES.bento.base, fill: c.inkLight, stroke: c.displayDark }, 0)
      .to(rimRef.value, { morphSVG: STAGES.bento.rim, fill: c.chassis, stroke: c.displayDark }, 0)
      .to(top1Ref.value, { morphSVG: STAGES.bento.top1, fill: c.primary, stroke: c.displayDark }, 0)
      .to(top2Ref.value, { morphSVG: STAGES.bento.top2, fill: c.fresh, stroke: c.displayDark }, 0)
      .to(top3Ref.value, { morphSVG: STAGES.bento.top3, fill: c.woodMid, stroke: c.displayDark }, 0)

      .to(bgRef.value, { morphSVG: STAGES.ramen.bg, fill: c.primary }, 1)
      .to(baseRef.value, { morphSVG: STAGES.ramen.base, fill: c.displayDark, stroke: c.inkLight }, 1)
      .to(rimRef.value, { morphSVG: STAGES.ramen.rim, fill: c.inkLight, stroke: c.displayDark }, 1)
      .to(top1Ref.value, { morphSVG: STAGES.ramen.top1, fill: c.warm, stroke: c.displayDark }, 1)
      .to(top2Ref.value, { morphSVG: STAGES.ramen.top2, fill: c.primary, stroke: c.displayDark }, 1)
      .to(top3Ref.value, { morphSVG: STAGES.ramen.top3, fill: c.warm, stroke: c.displayDark }, 1)

      .to(bgRef.value, { morphSVG: STAGES.burger.bg, fill: c.primary }, 2)
      .to(baseRef.value, { morphSVG: STAGES.burger.base, fill: c.warm, stroke: c.displayDark }, 2)
      .to(rimRef.value, { morphSVG: STAGES.burger.rim, fill: c.woodDark, stroke: c.displayDark }, 2)
      .to(top1Ref.value, { morphSVG: STAGES.burger.top1, fill: c.warm, stroke: c.displayDark }, 2)
      .to(top2Ref.value, { morphSVG: STAGES.burger.top2, fill: c.warm, stroke: c.displayDark }, 2)
      .to(top3Ref.value, { morphSVG: STAGES.burger.top3, fill: c.fresh, stroke: c.displayDark }, 2)

    morphTimeline.progress(Math.min(1, Math.max(0, props.lipid / 100)))

    gsap.set(sparkleRefs.value.filter(Boolean), { opacity: 0, scale: 0, transformOrigin: '50% 50%' })
    if (discountTagRef.value) {
      gsap.set(discountTagRef.value, { opacity: 0, scale: 0.5, transformOrigin: '50% 50%' })
    }
    syncBudgetVisuals(props.budgetTier)
  }, svgRef.value)
})

onUnmounted(() => {
  if (sparkleTween) {
    sparkleTween.kill()
    sparkleTween = null
  }
  morphTimeline = null
  if (ctx) {
    ctx.revert()
    ctx = null
  }
})
</script>

<template>
  <svg
    ref="svgRef"
    viewBox="0 0 180 130"
    class="h-full w-full"
    aria-hidden="true"
  >
    <g ref="dishGroupRef">
      <path ref="bgRef" :d="STAGES.healthy.bg" fill-opacity="0.9" />
      <path ref="baseRef" :d="STAGES.healthy.base" stroke-width="3.8" stroke-linejoin="round" />
      <path ref="rimRef" :d="STAGES.healthy.rim" stroke-width="3.2" stroke-linejoin="round" />
      <path ref="top1Ref" :d="STAGES.healthy.top1" stroke-width="3" stroke-linejoin="round" />
      <path ref="top2Ref" :d="STAGES.healthy.top2" stroke-width="3" stroke-linejoin="round" />
      <path ref="top3Ref" :d="STAGES.healthy.top3" stroke-width="3" stroke-linejoin="round" />
    </g>

    <!-- 月底吃土區間「月底 65 折」復古特價貼紙 -->
    <g ref="discountTagRef" transform="translate(92, 86)">
      <rect
        x="0"
        y="0"
        width="76"
        height="28"
        rx="5"
        fill="var(--accent-primary)"
        stroke="var(--accent-warm)"
        stroke-width="2"
      />
      <text
        x="38"
        y="18.5"
        text-anchor="middle"
        font-size="12"
        font-weight="900"
        fill="var(--ink-on-accent)"
      >
        月底 65 折
      </text>
    </g>

    <!-- 發薪豪華區間金芒星輝 -->
    <g ref="sparkleGroupRef">
      <path
        v-for="(sp, idx) in SPARKLES"
        :key="idx"
        :ref="(el) => setSparkleRef(el, idx)"
        :d="`M ${sp.cx},${sp.cy - 9 * sp.scale} L ${sp.cx + 2.5 * sp.scale},${sp.cy - 2.5 * sp.scale} L ${sp.cx + 9 * sp.scale},${sp.cy} L ${sp.cx + 2.5 * sp.scale},${sp.cy + 2.5 * sp.scale} L ${sp.cx},${sp.cy + 9 * sp.scale} L ${sp.cx - 2.5 * sp.scale},${sp.cy + 2.5 * sp.scale} L ${sp.cx - 9 * sp.scale},${sp.cy} L ${sp.cx - 2.5 * sp.scale},${sp.cy - 2.5 * sp.scale} Z`"
        fill="var(--accent-warm)"
      />
    </g>
  </svg>
</template>
