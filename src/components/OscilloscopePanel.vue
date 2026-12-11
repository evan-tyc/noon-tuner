<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import gsap from 'gsap'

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
  resonance: {
    type: Object,
    required: true,
  },
  isCrystallizing: {
    type: Boolean,
    default: false,
  },
})

const canvasRef = ref(null)
const containerRef = ref(null)
const needleRef = ref(null)

let rafId = null
let resizeObserver = null
let phase = 0
let canvasWidth = 360
let canvasHeight = 180

const particles = Array.from({ length: 14 }, (_, idx) => ({
  x: (idx + 1) / 15,
  yOffset: 0,
  alpha: 0,
  speed: 0.4 + (idx % 4) * 0.2,
}))

function updateNeedle(value, crystallizing) {
  if (!needleRef.value) return
  const clamped = Math.min(100, Math.max(0, value))
  const targetAngle = -65 + (clamped / 100) * 130 + (crystallizing ? 6 : 0)
  gsap.to(needleRef.value, {
    rotation: targetAngle,
    duration: crystallizing ? 0.25 : 0.55,
    ease: 'elastic.out(1, 0.45)',
    overwrite: 'auto',
    transformOrigin: '50% 88%',
  })
}

watch(
  () => [props.resonance.value, props.isCrystallizing],
  ([val, cryst]) => {
    updateNeedle(val, cryst)
  }
)

function syncCanvasSize() {
  const canvas = canvasRef.value
  const container = containerRef.value
  if (!canvas || !container) return
  const rect = container.getBoundingClientRect()
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvasWidth = Math.max(240, Math.floor(rect.width))
  canvasHeight = Math.max(150, Math.floor(rect.height))
  canvas.width = canvasWidth * dpr
  canvas.height = canvasHeight * dpr
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
}

function getWaveColor(budget, isPeak, crystallizing) {
  if (crystallizing) return '#facc15'
  if (isPeak) return '#86efac'
  // budget 越高逐漸從螢光綠偏向暖琥珀色
  const ratio = budget / 100
  const r = Math.round(74 + ratio * (245 - 74))
  const g = Math.round(222 + ratio * (158 - 222))
  const b = Math.round(128 + ratio * (11 - 128))
  return `rgb(${r}, ${g}, ${b})`
}

function drawFrame() {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const w = canvasWidth
  const h = canvasHeight
  const midY = h / 2

  ctx.clearRect(0, 0, w, h)

  // 背景微弱餘暉
  ctx.fillStyle = '#07130c'
  ctx.fillRect(0, 0, w, h)

  // 座標格線
  ctx.strokeStyle = 'rgba(74, 222, 128, 0.14)'
  ctx.lineWidth = 1
  const cols = 8
  const rows = 4
  for (let c = 1; c < cols; c += 1) {
    const x = (w / cols) * c
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, h)
    ctx.stroke()
  }
  for (let r = 1; r < rows; r += 1) {
    const y = (h / rows) * r
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(w, y)
    ctx.stroke()
  }

  // 中心準線
  ctx.strokeStyle = 'rgba(74, 222, 128, 0.28)'
  ctx.beginPath()
  ctx.moveTo(0, midY)
  ctx.lineTo(w, midY)
  ctx.stroke()

  const baseFreq = 1.4 + (props.inertia / 100) * 3.8
  const amp = 14 + (props.lipid / 100) * (h * 0.28) + (props.isCrystallizing ? 10 : 0)
  const harmonicAmp = (props.lipid / 100) * 11
  const speed = props.isCrystallizing ? 0.19 : 0.055 + (props.inertia / 100) * 0.04
  phase += speed

  const waveColor = getWaveColor(props.budget, props.resonance.isPeak, props.isCrystallizing)

  // 次波（殘影）
  ctx.save()
  ctx.strokeStyle = waveColor
  ctx.globalAlpha = 0.28
  ctx.lineWidth = 1.5
  ctx.beginPath()
  for (let x = 0; x <= w; x += 3) {
    const t = (x / w) * Math.PI * 2
    const y =
      midY +
      Math.sin(t * baseFreq - phase * 0.85) * (amp * 0.78) +
      Math.cos(t * (baseFreq * 2.1) + phase) * harmonicAmp
    if (x === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.stroke()
  ctx.restore()

  // 主發光波形
  ctx.save()
  ctx.strokeStyle = waveColor
  ctx.shadowColor = waveColor
  ctx.shadowBlur = props.isCrystallizing || props.resonance.isPeak ? 16 : 9
  ctx.lineWidth = props.isCrystallizing ? 3 : 2.2
  ctx.beginPath()
  for (let x = 0; x <= w; x += 2) {
    const t = (x / w) * Math.PI * 2
    const jitter = props.isCrystallizing ? Math.sin(t * 14 + phase * 3) * 4 : 0
    const y =
      midY +
      Math.sin(t * baseFreq + phase) * amp +
      Math.sin(t * (baseFreq * 2.6) - phase * 1.4) * harmonicAmp +
      jitter
    if (x === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.stroke()
  ctx.restore()

  // 結晶狀態微粒噴發
  if (props.isCrystallizing || props.resonance.isPeak) {
    ctx.save()
    ctx.fillStyle = waveColor
    for (const p of particles) {
      p.yOffset = (p.yOffset + p.speed * (props.isCrystallizing ? 3.2 : 1.1)) % (h * 0.45)
      const px = p.x * w
      const py = midY - p.yOffset
      ctx.globalAlpha = Math.max(0.1, 0.85 - p.yOffset / (h * 0.45))
      ctx.beginPath()
      ctx.arc(px, py, props.isCrystallizing ? 2.4 : 1.5, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()
  }

  rafId = requestAnimationFrame(drawFrame)
}

onMounted(() => {
  syncCanvasSize()
  updateNeedle(props.resonance.value, props.isCrystallizing)
  if (typeof ResizeObserver !== 'undefined' && containerRef.value) {
    resizeObserver = new ResizeObserver(() => {
      syncCanvasSize()
    })
    resizeObserver.observe(containerRef.value)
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
  if (needleRef.value) {
    gsap.killTweensOf(needleRef.value)
  }
})
</script>

<template>
  <div class="grid grid-cols-1 gap-4 lg:grid-cols-12">
    <!-- 左側 Canvas 示波器螢幕 -->
    <div
      class="lg:col-span-8 rounded-xl border-2 border-[#0e1511] bg-[#08100b] p-3 shadow-[inset_0_4px_14px_rgba(0,0,0,0.85)]"
    >
      <div class="mb-2 flex items-center justify-between px-1">
        <span class="font-mono-tech text-[11px] tracking-widest text-[var(--lab-phosphor)]/80">
          CRT-OSC // WAVEFORM MONITOR
        </span>
        <span class="font-mono-tech text-[11px] text-[var(--lab-amber)]/90">
          FREQ {{ (1.4 + (inertia / 100) * 3.8).toFixed(1) }}Hz · AMP {{ Math.round(lipid) }}%
        </span>
      </div>
      <div
        ref="containerRef"
        class="relative h-44 sm:h-48 w-full overflow-hidden rounded-lg border border-[var(--lab-phosphor)]/30 bg-[#07130c]"
      >
        <canvas ref="canvasRef" class="block h-full w-full"></canvas>
        <!-- 掃描線濾鏡紋理 -->
        <div
          class="pointer-events-none absolute inset-0 opacity-20"
          style="background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 0, 0, 0.55) 3px)"
        ></div>
      </div>
    </div>

    <!-- 右側 單一總共振類比指針錶頭 -->
    <div
      class="lg:col-span-4 flex flex-col justify-between rounded-xl border-2 border-[var(--lab-brass)]/50 bg-[#101612] p-4 shadow-inner"
    >
      <div class="flex items-center justify-between">
        <span class="font-mono-tech text-[11px] tracking-wider text-[var(--lab-brass-bright)]">
          RESONANCE METER
        </span>
        <span
          class="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono-tech text-[11px]"
          :class="
            resonance.isPeak
              ? 'bg-[var(--lab-phosphor)]/20 text-[var(--lab-phosphor)]'
              : 'bg-[var(--lab-amber)]/15 text-[var(--lab-amber)]'
          "
        >
          <span
            class="h-2 w-2 rounded-full"
            :class="resonance.isPeak ? 'bg-[var(--lab-phosphor)]' : 'bg-[var(--lab-amber)]'"
          ></span>
          {{ resonance.isPeak ? 'PEAK' : 'READY' }}
        </span>
      </div>

      <!-- SVG 類比半圓錶頭（GSAP 控制指針旋轉，無 CSS transition） -->
      <div class="relative mx-auto my-2 w-full max-w-[220px]">
        <svg viewBox="0 0 200 120" class="w-full overflow-visible">
          <!-- 錶盤底弧 -->
          <path
            d="M 24 102 A 76 76 0 0 1 176 102"
            fill="none"
            stroke="#2a352e"
            stroke-width="10"
            stroke-linecap="round"
          />
          <!-- 綠燈可反應區段 -->
          <path
            d="M 55 41 A 76 76 0 0 1 176 102"
            fill="none"
            stroke="#4ade80"
            stroke-opacity="0.55"
            stroke-width="6"
            stroke-linecap="round"
          />
          <!-- 黃金高能區 -->
          <path
            d="M 142 38 A 76 76 0 0 1 176 102"
            fill="none"
            stroke="#f59e0b"
            stroke-opacity="0.8"
            stroke-width="6"
            stroke-linecap="round"
          />

          <!-- 刻度線 -->
          <g stroke="#9ca899" stroke-width="1.5">
            <line x1="24" y1="102" x2="34" y2="102" />
            <line x1="100" y1="26" x2="100" y2="36" />
            <line x1="176" y1="102" x2="166" y2="102" />
          </g>

          <!-- GSAP 驅動之指針群組 -->
          <g ref="needleRef">
            <line
              x1="100"
              y1="102"
              x2="100"
              y2="34"
              stroke="#f59e0b"
              stroke-width="3"
              stroke-linecap="round"
            />
          </g>

          <!-- 中心銅軸帽 -->
          <circle cx="100" cy="102" r="7" fill="#c89b3c" stroke="#5b4212" stroke-width="2" />
        </svg>
      </div>

      <div class="rounded-lg border border-[var(--lab-brass)]/25 bg-black/35 px-3 py-2 text-center">
        <p class="font-mono-tech text-xl font-bold text-[#f2f0e6]">
          {{ resonance.value }}%
        </p>
        <p class="mt-0.5 text-xs text-[var(--lab-phosphor)]">
          {{ resonance.stageText }}
        </p>
      </div>
    </div>
  </div>
</template>
