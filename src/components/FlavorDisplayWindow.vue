<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import gsap from 'gsap'
import FoodIllustration from './FoodIllustration.vue'
import { readThemeColor } from '../utils/themeTokens.js'

const props = defineProps({
  inertia: {
    type: Number,
    required: true,
  },
  lipid: {
    type: Number,
    required: true,
  },
  budget: {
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

const canvasRef = ref(null)
const waveBoxRef = ref(null)
const illuWrapRef = ref(null)

let rafId = null
let resizeObserver = null
let phase = 0
let width = 260
let height = 84

const particles = Array.from({ length: 12 }, (_, idx) => ({
  x: (idx + 1) / 13,
  offset: 0,
  speed: 0.45 + (idx % 3) * 0.25,
}))

watch(
  () => props.craving.moodKey,
  () => {
    if (!illuWrapRef.value) return
    gsap.killTweensOf(illuWrapRef.value)
    gsap.fromTo(
      illuWrapRef.value,
      { scale: 0.9, y: 4 },
      { scale: 1, y: 0, duration: 0.35, ease: 'back.out(1.7)', overwrite: 'auto' }
    )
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
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
}

function drawFrame() {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const w = width
  const h = height
  const midY = h / 2

  const bgColor = readThemeColor('--surface-wave-bg', '#12100e')
  const waveColor = props.isCrystallizing
    ? readThemeColor('--accent-warm', '#f2b705')
    : readThemeColor(props.craving.accentToken, '#e84e1b')

  ctx.clearRect(0, 0, w, h)
  ctx.fillStyle = bgColor
  ctx.fillRect(0, 0, w, h)

  // 淡化橫向基準線
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(0, midY)
  ctx.lineTo(w, midY)
  ctx.stroke()

  const freq = 1.5 + (props.inertia / 100) * 3.1
  const amp = 7 + (props.lipid / 100) * (h * 0.28) + (props.isCrystallizing ? 6 : 0)
  const speed = props.isCrystallizing ? 0.18 : 0.045 + (props.inertia / 100) * 0.04
  phase += speed

  ctx.save()
  ctx.strokeStyle = waveColor
  ctx.shadowColor = waveColor
  ctx.shadowBlur = props.isCrystallizing ? 14 : 9
  ctx.lineWidth = props.isCrystallizing ? 3 : 2.5
  ctx.beginPath()
  for (let x = 0; x <= w; x += 3) {
    const t = (x / w) * Math.PI * 2
    const y =
      midY +
      Math.sin(t * freq + phase) * amp +
      Math.cos(t * freq * 2.1 - phase) * (amp * 0.25)
    if (x === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.stroke()
  ctx.restore()

  if (props.isCrystallizing) {
    ctx.save()
    ctx.fillStyle = waveColor
    for (const p of particles) {
      p.offset = (p.offset + p.speed * 2.8) % (h * 0.45)
      ctx.globalAlpha = Math.max(0.15, 0.85 - p.offset / (h * 0.45))
      ctx.beginPath()
      ctx.arc(p.x * w, midY - p.offset, 2, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()
  }

  rafId = requestAnimationFrame(drawFrame)
}

onMounted(() => {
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
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
  if (resizeObserver) {
    resizeObserver.disconnect()
    resizeObserver = null
  }
  if (illuWrapRef.value) {
    gsap.killTweensOf(illuWrapRef.value)
  }
})
</script>

<template>
  <div
    class="rounded-xl border-2 border-[var(--border-hardware)] bg-[var(--surface-display)] p-3 sm:p-4 text-[var(--ink-on-dark)] shadow-[inset_0_4px_14px_rgba(0,0,0,0.85)]"
  >
    <div class="flex items-center gap-3 sm:grid sm:grid-cols-12 sm:gap-4">
      <!-- 左側 Risograph 食物剪影 -->
      <div
        class="shrink-0 w-24 h-20 sm:w-full sm:h-36 sm:col-span-5 flex items-center justify-center rounded-lg border border-white/10 bg-[var(--surface-display-inner)] p-1.5 sm:p-3"
      >
        <div ref="illuWrapRef" class="h-full w-full flex items-center justify-center">
          <FoodIllustration :mood-key="craving.moodKey" />
        </div>
      </div>

      <!-- 右側 口味標籤、暖色風味波與即時線索 -->
      <div class="min-w-0 flex-1 sm:col-span-7 flex flex-col justify-between gap-1.5 sm:gap-2.5">
        <div class="flex flex-wrap items-center justify-between gap-1.5">
          <span
            class="rounded px-2 py-0.5 text-xs font-bold tracking-wide"
            :style="{
              backgroundColor: `var(${craving.accentToken})`,
              color: `var(${craving.badgeTextToken})`,
            }"
          >
            {{ craving.moodBadge }}
          </span>
          <span class="font-mono-tech text-xs text-[var(--accent-warm)]">
            {{ craving.budgetHint }}
          </span>
        </div>

        <div
          ref="waveBoxRef"
          class="relative h-10 sm:h-20 w-full overflow-hidden rounded-lg border border-white/10 bg-[var(--surface-wave-bg)]"
        >
          <canvas ref="canvasRef" class="block h-full w-full"></canvas>
        </div>

        <p class="truncate text-xs sm:text-sm font-bold text-[var(--ink-on-dark)]">
          {{ craving.sensoryClue }}
        </p>
      </div>
    </div>
  </div>
</template>
