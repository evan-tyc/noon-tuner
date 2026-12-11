<script setup>
import { onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import { gsap } from '../utils/gsapSetup.js'
import FoodIllustration from './FoodIllustration.vue'
import { readThemePalette } from '../utils/themeTokens.js'

const props = defineProps({
  inertia: {
    type: Number,
    required: true,
  },
  lipid: {
    type: Number,
    required: true,
  },
  craving: {
    type: Object,
    required: true,
  },
  isCrystallizing: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['budget-tier-change'])

const displayRootRef = ref(null)
const canvasRef = ref(null)
const waveBoxRef = ref(null)
const badgeRef = ref(null)
const clueRef = ref(null)
const coinRefs = ref([])
const alertRef = ref(null)

const priceProxy = reactive({
  val: props.craving.budgetCenter,
})

let ctx = null
let rafId = null
let resizeObserver = null
let alertTween = null
let palette = readThemePalette()
let phase = 0
let width = 260
let height = 84

const SCRAMBLE_CHARS = '0123456789散步巷口外送清爽均衡爆卡銅板合理豪華'

const particles = Array.from({ length: 12 }, (_, idx) => ({
  x: (idx + 1) / 13,
  offset: 0,
  speed: 0.45 + (idx % 3) * 0.25,
}))

function setCoinRef(el, idx) {
  if (el) coinRefs.value[idx] = el
}

function scrambleElementText(el, nextText) {
  if (!el || !ctx) return
  ctx.add(() => {
    gsap.to(el, {
      duration: 0.34,
      scrambleText: {
        text: nextText,
        chars: SCRAMBLE_CHARS,
        speed: 0.65,
      },
      overwrite: 'auto',
    })
  })
}

function syncCoins(count) {
  if (!ctx) return
  ctx.add(() => {
    coinRefs.value.forEach((el, idx) => {
      if (!el) return
      if (idx < count) {
        gsap.to(el, {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 0.28,
          ease: 'back.out(2)',
          overwrite: 'auto',
        })
      } else {
        gsap.to(el, {
          scale: 0.35,
          y: -5,
          opacity: 0.16,
          duration: 0.18,
          ease: 'power2.in',
          overwrite: 'auto',
        })
      }
    })
  })
}

function syncTierAura(tier) {
  if (!displayRootRef.value || !ctx) return
  if (alertTween) {
    alertTween.kill()
    alertTween = null
  }

  const warmColor = palette.warm
  const brokeColor = palette.primary
  const baseBorder = palette.borderHardware

  ctx.add(() => {
    if (tier === 'rich') {
      gsap.to(displayRootRef.value, {
        borderColor: warmColor,
        boxShadow: `inset 0 4px 14px rgba(0,0,0,0.85), 0 0 18px color-mix(in srgb, ${warmColor} 35%, transparent)`,
        duration: 0.35,
        overwrite: 'auto',
      })
    } else if (tier === 'broke') {
      gsap.to(displayRootRef.value, {
        borderColor: brokeColor,
        boxShadow: `inset 0 4px 14px rgba(0,0,0,0.85), 0 0 14px color-mix(in srgb, ${brokeColor} 30%, transparent)`,
        duration: 0.3,
        overwrite: 'auto',
      })
      if (alertRef.value) {
        alertTween = gsap.fromTo(
          alertRef.value,
          { opacity: 0.55 },
          { opacity: 1, duration: 0.55, repeat: -1, yoyo: true, ease: 'sine.inOut' }
        )
      }
    } else {
      gsap.to(displayRootRef.value, {
        borderColor: baseBorder,
        boxShadow: 'inset 0 4px 14px rgba(0,0,0,0.85)',
        duration: 0.3,
        overwrite: 'auto',
      })
    }
  })
}

watch(
  () => props.craving.moodBadge,
  (nextBadge, prevBadge) => {
    if (nextBadge !== prevBadge && badgeRef.value) {
      scrambleElementText(badgeRef.value, nextBadge)
    }
  }
)

watch(
  () => props.craving.sensoryClue,
  (nextClue, prevClue) => {
    if (nextClue !== prevClue && clueRef.value) {
      scrambleElementText(clueRef.value, nextClue)
    }
  }
)

watch(
  () => props.craving.budgetCenter,
  (nextVal) => {
    if (!ctx) {
      priceProxy.val = nextVal
      return
    }
    ctx.add(() => {
      gsap.to(priceProxy, {
        val: nextVal,
        duration: 0.32,
        snap: { val: 1 },
        ease: 'power2.out',
        overwrite: 'auto',
      })
    })
  }
)

watch(
  () => props.craving.coinCount,
  (count) => {
    syncCoins(count)
  }
)

watch(
  () => props.craving.budgetTier,
  (tier, prevTier) => {
    syncTierAura(tier)
    if (tier !== prevTier) {
      emit('budget-tier-change', tier)
    }
  }
)

function syncCanvasSize() {
  const canvas = canvasRef.value
  const box = waveBoxRef.value
  if (!canvas || !box) return
  const rect = box.getBoundingClientRect()
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  width = Math.max(150, Math.floor(rect.width))
  height = Math.max(40, Math.floor(rect.height))
  canvas.width = width * dpr
  canvas.height = height * dpr
  const canvasCtx = canvas.getContext('2d')
  if (canvasCtx) {
    canvasCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
}

function drawFrame() {
  const canvas = canvasRef.value
  if (!canvas) return
  const canvasCtx = canvas.getContext('2d')
  if (!canvasCtx) return

  const w = width
  const h = height
  const midY = h / 2

  const bgColor = palette.waveBg
  const warmColor = palette.warm
  const brokeColor = palette.primary
  const waveColor = props.isCrystallizing
    ? warmColor
    : props.craving.budgetTier === 'broke'
      ? brokeColor
      : palette.byToken[props.craving.accentToken] || warmColor

  canvasCtx.clearRect(0, 0, w, h)
  canvasCtx.fillStyle = bgColor
  canvasCtx.fillRect(0, 0, w, h)

  canvasCtx.strokeStyle = 'rgba(255, 255, 255, 0.08)'
  canvasCtx.lineWidth = 1
  canvasCtx.beginPath()
  canvasCtx.moveTo(0, midY)
  canvasCtx.lineTo(w, midY)
  canvasCtx.stroke()

  // 月底吃土區間：切換為垂死心電圖（EKG）波形
  if (props.craving.budgetTier === 'broke' && !props.isCrystallizing) {
    phase += 0.045
    canvasCtx.save()
    canvasCtx.strokeStyle = brokeColor
    canvasCtx.shadowColor = brokeColor
    canvasCtx.shadowBlur = 8
    canvasCtx.lineWidth = 2.2
    canvasCtx.beginPath()
    const cycle = 92
    const scrollPx = (phase * 38) % cycle
    for (let x = 0; x <= w; x += 2) {
      const local = (x + scrollPx) % cycle
      let offset = 0
      if (local > 24 && local <= 30) offset = -4
      else if (local > 30 && local <= 36) offset = 5
      else if (local > 36 && local <= 41) offset = -(h * 0.34)
      else if (local > 41 && local <= 46) offset = h * 0.22
      else if (local > 46 && local <= 52) offset = -3
      const y = midY + offset
      if (x === 0) canvasCtx.moveTo(x, y)
      else canvasCtx.lineTo(x, y)
    }
    canvasCtx.stroke()
    canvasCtx.restore()
    rafId = requestAnimationFrame(drawFrame)
    return
  }

  const freq = 1.5 + (props.inertia / 100) * 3.1
  const amp = 7 + (props.lipid / 100) * (h * 0.28) + (props.isCrystallizing ? 6 : 0)
  const speed = props.isCrystallizing ? 0.18 : 0.045 + (props.inertia / 100) * 0.04
  phase += speed

  // 發薪豪華區間疊加第二條金色雙軌波形
  if (props.craving.budgetTier === 'rich') {
    canvasCtx.save()
    canvasCtx.strokeStyle = warmColor
    canvasCtx.globalAlpha = 0.45
    canvasCtx.lineWidth = 1.6
    canvasCtx.beginPath()
    for (let x = 0; x <= w; x += 3) {
      const t = (x / w) * Math.PI * 2
      const y = midY + Math.cos(t * (freq * 1.4) - phase * 1.3) * (amp * 0.72)
      if (x === 0) canvasCtx.moveTo(x, y)
      else canvasCtx.lineTo(x, y)
    }
    canvasCtx.stroke()
    canvasCtx.restore()
  }

  canvasCtx.save()
  canvasCtx.strokeStyle = waveColor
  canvasCtx.shadowColor = waveColor
  canvasCtx.shadowBlur = props.isCrystallizing || props.craving.budgetTier === 'rich' ? 14 : 9
  canvasCtx.lineWidth = props.isCrystallizing ? 3 : 2.5
  canvasCtx.beginPath()
  for (let x = 0; x <= w; x += 3) {
    const t = (x / w) * Math.PI * 2
    const y =
      midY +
      Math.sin(t * freq + phase) * amp +
      Math.cos(t * freq * 2.1 - phase) * (amp * 0.25)
    if (x === 0) canvasCtx.moveTo(x, y)
    else canvasCtx.lineTo(x, y)
  }
  canvasCtx.stroke()
  canvasCtx.restore()

  if (props.isCrystallizing) {
    canvasCtx.save()
    canvasCtx.fillStyle = waveColor
    for (const p of particles) {
      p.offset = (p.offset + p.speed * 2.8) % (h * 0.45)
      canvasCtx.globalAlpha = Math.max(0.15, 0.85 - p.offset / (h * 0.45))
      canvasCtx.beginPath()
      canvasCtx.arc(p.x * w, midY - p.offset, 2, 0, Math.PI * 2)
      canvasCtx.fill()
    }
    canvasCtx.restore()
  }

  rafId = requestAnimationFrame(drawFrame)
}

onMounted(() => {
  palette = readThemePalette()
  ctx = gsap.context(() => {}, displayRootRef.value)
  syncCoins(props.craving.coinCount)
  syncTierAura(props.craving.budgetTier)

  syncCanvasSize()
  if (typeof ResizeObserver !== 'undefined' && waveBoxRef.value) {
    resizeObserver = new ResizeObserver(() => {
      syncCanvasSize()
    })
    resizeObserver.observe(waveBoxRef.value)
  }
  rafId = requestAnimationFrame(drawFrame)
})

onUnmounted(() => {
  if (alertTween) {
    alertTween.kill()
    alertTween = null
  }
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
  if (resizeObserver) {
    resizeObserver.disconnect()
    resizeObserver = null
  }
  if (ctx) {
    ctx.revert()
    ctx = null
  }
})
</script>

<template>
  <div
    ref="displayRootRef"
    class="rounded-xl border-2 border-[var(--border-hardware)] bg-[var(--surface-display)] p-3 sm:p-4 text-[var(--ink-on-dark)] shadow-[inset_0_4px_14px_rgba(0,0,0,0.85)]"
  >
    <div class="flex items-center gap-3 sm:grid sm:grid-cols-12 sm:gap-4">
      <!-- 左側 6 層 MorphSVG 食物即時漸變區 -->
      <div
        class="shrink-0 w-20 h-20 sm:w-full sm:h-36 sm:col-span-5 flex items-center justify-center rounded-lg border border-white/10 bg-[var(--surface-display-inner)] p-1 sm:p-3"
      >
        <FoodIllustration :lipid="lipid" :budget-tier="craving.budgetTier" />
      </div>

      <!-- 右側 組合標籤、荷包跳錶銅板列、暖色風味波與跳字線索 -->
      <div class="min-w-0 flex-1 sm:col-span-7 flex flex-col justify-between gap-1.5 sm:gap-2.5">
        <div class="flex items-center justify-between gap-1 sm:gap-1.5">
          <span
            ref="badgeRef"
            class="truncate rounded px-1.5 py-0.5 sm:px-2 text-xs font-bold tracking-tight sm:tracking-wide"
            :style="{
              backgroundColor: `var(${craving.accentToken})`,
              color: `var(${craving.badgeTextToken})`,
            }"
          >
            {{ craving.moodBadge }}
          </span>

          <!-- 03 荷包防線專屬：跳錶計價器 ＋ 彈性銅板疊疊樂 ＋ 月底警報 -->
          <div class="flex shrink-0 items-center gap-1 sm:gap-1.5 whitespace-nowrap">
            <span
              v-if="craving.budgetTier === 'broke'"
              ref="alertRef"
              class="rounded bg-[var(--accent-primary)] px-1 sm:px-1.5 py-0.5 text-xs font-bold text-[var(--ink-on-accent)]"
            >
              月底警報
            </span>
            <div class="hidden sm:flex items-center gap-0.5" aria-hidden="true">
              <span
                v-for="idx in 5"
                :key="idx"
                :ref="(el) => setCoinRef(el, idx - 1)"
                class="inline-block h-2.5 w-2.5 rounded-full border border-[var(--border-hardware)] bg-[var(--accent-warm)]"
              ></span>
            </div>
            <span class="font-mono-tech text-xs font-bold text-[var(--accent-warm)]">
              NT$ {{ Math.round(priceProxy.val) }}
            </span>
          </div>
        </div>

        <div
          ref="waveBoxRef"
          class="relative h-10 sm:h-20 w-full overflow-hidden rounded-lg border border-white/10 bg-[var(--surface-wave-bg)]"
        >
          <canvas ref="canvasRef" class="block h-full w-full"></canvas>
        </div>

        <p ref="clueRef" class="truncate text-xs sm:text-sm font-bold text-[var(--ink-on-dark)]">
          {{ craving.sensoryClue }}
        </p>
      </div>
    </div>
  </div>
</template>
