<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { Draggable, gsap } from '../utils/gsapSetup.js'

const props = defineProps({
  modelValue: {
    type: Number,
    required: true,
  },
  config: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue', 'tick'])

const trackRef = ref(null)
const thumbRef = ref(null)

let ctx = null
let draggableInstance = null
let resizeObserver = null
let maxX = 1
let isDragging = false
let tickAccumulator = 0

function clamp(val) {
  return Math.min(100, Math.max(0, Math.round(val)))
}

function emitValue(nextVal) {
  const clamped = clamp(nextVal)
  const diff = Math.abs(clamped - props.modelValue)
  if (diff === 0) return

  tickAccumulator += diff
  if (tickAccumulator >= 4) {
    tickAccumulator = 0
    emit('tick')
  }
  emit('update:modelValue', clamped)
}

function measureBounds() {
  if (!trackRef.value || !thumbRef.value) return
  const trackWidth = trackRef.value.clientWidth
  const thumbWidth = thumbRef.value.offsetWidth || 26
  maxX = Math.max(1, trackWidth - thumbWidth)
  if (draggableInstance) {
    draggableInstance.applyBounds({ minX: 0, maxX })
  }
}

function syncThumbToValue(val, animate = false) {
  if (!thumbRef.value || isDragging) return
  const targetX = (clamp(val) / 100) * maxX
  const run = () => {
    if (animate) {
      gsap.to(thumbRef.value, {
        x: targetX,
        duration: 0.24,
        ease: 'back.out(1.6)',
        overwrite: 'auto',
        onUpdate: () => {
          if (draggableInstance) draggableInstance.update()
        },
      })
    } else {
      gsap.set(thumbRef.value, { x: targetX })
      if (draggableInstance) draggableInstance.update()
    }
  }
  if (ctx) ctx.add(run)
  else run()
}

const activePresetIndex = computed(() => {
  if (props.modelValue <= 33) return 0
  if (props.modelValue <= 66) return 1
  return 2
})

function selectPreset(val) {
  if (props.modelValue !== val) {
    tickAccumulator = 0
    emit('tick')
    emit('update:modelValue', val)
  }
  syncThumbToValue(val, true)
}

function onTrackClick(event) {
  if (!trackRef.value || !thumbRef.value) return
  if (event.target === thumbRef.value) return
  const rect = trackRef.value.getBoundingClientRect()
  const thumbWidth = thumbRef.value.offsetWidth || 26
  const ratio = (event.clientX - rect.left - thumbWidth / 2) / maxX
  const nextVal = clamp(ratio * 100)
  emitValue(nextVal)
  syncThumbToValue(nextVal, true)
}

function onWheel(event) {
  const step = event.deltaY < 0 ? 4 : -4
  const nextVal = clamp(props.modelValue + step)
  emitValue(nextVal)
  syncThumbToValue(nextVal, false)
}

function onKeyDown(event) {
  if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
    event.preventDefault()
    const nextVal = clamp(props.modelValue + 4)
    emitValue(nextVal)
    syncThumbToValue(nextVal, true)
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
    event.preventDefault()
    const nextVal = clamp(props.modelValue - 4)
    emitValue(nextVal)
    syncThumbToValue(nextVal, true)
  }
}

watch(
  () => props.modelValue,
  (val) => {
    if (!isDragging) {
      syncThumbToValue(val, false)
    }
  }
)

onMounted(() => {
  ctx = gsap.context(() => {
    measureBounds()
    syncThumbToValue(props.modelValue, false)

    const created = Draggable.create(thumbRef.value, {
      type: 'x',
      bounds: { minX: 0, maxX },
      inertia: true,
      throwResistance: 6500,
      maxDuration: 0.32,
      minDuration: 0.1,
      overshootTolerance: 0,
      edgeResistance: 1,
      allowNativeTouchScrolling: false,
      onPress() {
        isDragging = true
        gsap.killTweensOf(thumbRef.value)
      },
      onDrag() {
        emitValue((this.x / maxX) * 100)
      },
      onThrowUpdate() {
        emitValue((this.x / maxX) * 100)
      },
      onRelease() {
        if (!this.isThrowing) {
          isDragging = false
        }
      },
      onThrowComplete() {
        isDragging = false
        emitValue((this.x / maxX) * 100)
      },
    })

    draggableInstance = created[0] || null

    if (typeof ResizeObserver !== 'undefined' && trackRef.value) {
      resizeObserver = new ResizeObserver(() => {
        measureBounds()
        syncThumbToValue(props.modelValue, false)
      })
      resizeObserver.observe(trackRef.value)
    }
  })
})

onUnmounted(() => {
  if (resizeObserver) {
    resizeObserver.disconnect()
    resizeObserver = null
  }
  draggableInstance = null
  if (ctx) {
    ctx.revert()
    ctx = null
  }
})
</script>

<template>
  <div
    class="rounded-xl border-2 border-[var(--border-hardware)] bg-[var(--surface-plate)] p-2 sm:p-3.5"
  >
    <div class="flex items-center justify-between gap-1.5 sm:gap-2">
      <div class="flex min-w-0 items-center gap-1.5 sm:gap-2">
        <span
          class="shrink-0 rounded bg-[var(--ink-primary)] px-1.5 py-0.5 font-mono-tech text-xs font-bold text-[var(--surface-desk)]"
        >
          {{ config.indexLabel }}
        </span>
        <span class="truncate text-sm sm:text-base font-black tracking-wide text-[var(--ink-primary)]">
          {{ config.title }}
        </span>
      </div>

      <!-- 一鍵直覺點選檔位 -->
      <div class="flex shrink-0 gap-1 sm:gap-1.5">
        <button
          v-for="(preset, idx) in config.presets"
          :key="preset.label"
          type="button"
          class="cursor-pointer whitespace-nowrap rounded border border-[var(--border-hardware)] px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-xs font-bold transition-colors"
          :style="{
            backgroundColor:
              idx === activePresetIndex ? 'var(--accent-primary)' : 'var(--surface-desk)',
            color: idx === activePresetIndex ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
          }"
          @click="selectPreset(preset.value)"
        >
          {{ preset.label }}
        </button>
      </div>
    </div>

    <!-- 類比物理慣性軌道 -->
    <div
      class="relative mt-2 sm:mt-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-track-well)] px-3 py-2.5 sm:py-3"
      @wheel.prevent="onWheel"
    >
      <span
        class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xs sm:text-sm font-black tracking-widest text-[var(--ink-primary)] opacity-10"
      >
        {{ config.watermark }}
      </span>
      <div class="ruler-ticks pointer-events-none absolute inset-x-4 top-1 h-2"></div>

      <!-- 軌道本體與 Draggable 滑塊 -->
      <div
        ref="trackRef"
        class="relative z-10 flex h-8 w-full cursor-pointer items-center touch-none select-none"
        @click="onTrackClick"
      >
        <div
          class="h-2.5 w-full rounded-full bg-[var(--surface-track-slot)] shadow-[inset_0_2px_4px_rgba(0,0,0,0.75)]"
        ></div>

        <button
          ref="thumbRef"
          type="button"
          role="slider"
          tabindex="0"
          :aria-label="config.title"
          aria-valuemin="0"
          aria-valuemax="100"
          :aria-valuenow="modelValue"
          class="tactile-thumb absolute left-0 top-1/2 -translate-y-1/2 h-8 w-7 rounded-md flex items-center justify-center cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          @keydown="onKeyDown"
        >
          <span class="h-4 w-0.5 rounded-full bg-[var(--ink-muted)]"></span>
        </button>
      </div>
    </div>
  </div>
</template>
