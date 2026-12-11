<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  modelValue: {
    type: Number,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  code: {
    type: String,
    required: true,
  },
  lowLabel: {
    type: String,
    required: true,
  },
  midLabel: {
    type: String,
    required: true,
  },
  highLabel: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue', 'tick'])

const isDragging = ref(false)
let startX = 0
let startY = 0
let startVal = 0
let tickAccumulator = 0

function clamp(val) {
  return Math.min(100, Math.max(0, Math.round(val)))
}

function updateValue(nextVal) {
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

const angle = computed(() => -135 + (props.modelValue / 100) * 270)

const stageLabel = computed(() => {
  if (props.modelValue <= 33) return props.lowLabel
  if (props.modelValue <= 66) return props.midLabel
  return props.highLabel
})

const tickAngles = computed(() => {
  const list = []
  for (let i = 0; i <= 10; i += 1) {
    list.push(-135 + i * 27)
  }
  return list
})

function onPointerDown(event) {
  isDragging.value = true
  startX = event.clientX
  startY = event.clientY
  startVal = props.modelValue
  event.currentTarget.setPointerCapture(event.pointerId)
}

function onPointerMove(event) {
  if (!isDragging.value) return
  const dy = startY - event.clientY
  const dx = event.clientX - startX
  const delta = (dy + dx * 0.5) * 0.65
  updateValue(startVal + delta)
}

function onPointerUp(event) {
  if (!isDragging.value) return
  isDragging.value = false
  if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
    event.currentTarget.releasePointerCapture(event.pointerId)
  }
}

function onWheel(event) {
  const step = event.deltaY < 0 ? 4 : -4
  updateValue(props.modelValue + step)
}

function onKeyDown(event) {
  if (event.key === 'ArrowUp' || event.key === 'ArrowRight') {
    event.preventDefault()
    updateValue(props.modelValue + 3)
  } else if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') {
    event.preventDefault()
    updateValue(props.modelValue - 3)
  }
}
</script>

<template>
  <div
    class="flex flex-col items-center rounded-xl border border-[var(--lab-brass)]/35 bg-black/25 px-4 py-4 shadow-inner"
  >
    <div class="w-full flex items-center justify-between text-[11px] font-mono-tech text-[var(--lab-brass-bright)]/85">
      <span>{{ code }}</span>
      <span>{{ String(modelValue).padStart(3, '0') }}</span>
    </div>

    <h3 class="font-display mt-1 text-base font-bold tracking-wide text-[#f2f0e6]">
      {{ label }}
    </h3>

    <div
      class="relative mt-3 h-32 w-32 flex items-center justify-center touch-none select-none cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lab-phosphor)] rounded-full"
      role="slider"
      tabindex="0"
      :aria-label="label"
      :aria-valuemin="0"
      :aria-valuemax="100"
      :aria-valuenow="modelValue"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @wheel.prevent="onWheel"
      @keydown="onKeyDown"
    >
      <!-- 外圈刻度 -->
      <span
        v-for="(deg, idx) in tickAngles"
        :key="idx"
        class="pointer-events-none absolute left-1/2 top-1/2 h-14 w-0.5 origin-bottom"
        :style="{ transform: `translate(-50%, -100%) rotate(${deg}deg)` }"
      >
        <span
          class="block w-full rounded-full"
          :class="idx % 5 === 0 ? 'h-2.5 bg-[var(--lab-brass-bright)]' : 'h-1.5 bg-[var(--lab-brass)]/55'"
        ></span>
      </span>

      <!-- 黃銅底座與可旋轉本體（直接綁定角度，避免與拖曳手勢衝突） -->
      <div
        class="relative h-22 w-22 rounded-full border-2 border-[#75581d] shadow-[0_8px_18px_rgba(0,0,0,0.75),inset_0_2px_4px_rgba(255,240,190,0.45)]"
        :style="{
          transform: `rotate(${angle}deg)`,
          background: 'radial-gradient(circle at 32% 30%, #f1d98c 0%, #c89b3c 48%, #705118 100%)',
        }"
      >
        <div
          class="absolute inset-2 rounded-full border border-[#5d4313]/60 bg-gradient-to-br from-[#d9b35d]/40 to-[#594012]/60"
        ></div>
        <span
          class="absolute left-1/2 top-1.5 h-5 w-1.5 -translate-x-1/2 rounded-full bg-[#141916] shadow-[0_0_4px_rgba(255,240,180,0.6)]"
        ></span>
      </div>
    </div>

    <!-- 下方復古銘牌狀態 -->
    <div
      class="mt-2 w-full rounded border border-[var(--lab-brass)]/30 bg-[#0d120f] px-2.5 py-1.5 text-center"
    >
      <p class="text-xs font-medium text-[var(--lab-phosphor)] tracking-wide">
        {{ stageLabel }}
      </p>
    </div>

    <div class="mt-2 w-full flex justify-between text-[10px] text-[#98a496]">
      <span>{{ lowLabel }}</span>
      <span>{{ highLabel }}</span>
    </div>
  </div>
</template>
