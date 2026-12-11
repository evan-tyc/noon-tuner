<script setup>
import { computed } from 'vue'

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

let tickAccumulator = 0

function clamp(val) {
  return Math.min(100, Math.max(0, Math.round(val)))
}

function applyValue(nextVal) {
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

const activePresetIndex = computed(() => {
  if (props.modelValue <= 33) return 0
  if (props.modelValue <= 66) return 1
  return 2
})

function onInput(event) {
  applyValue(Number(event.target.value))
}

function selectPreset(val) {
  if (props.modelValue !== val) {
    tickAccumulator = 0
    emit('tick')
    emit('update:modelValue', val)
  }
}

function onWheel(event) {
  const step = event.deltaY < 0 ? 4 : -4
  applyValue(props.modelValue + step)
}
</script>

<template>
  <div
    class="rounded-xl border-2 border-[var(--border-hardware)] bg-[var(--surface-plate)] p-2.5 sm:p-3.5"
  >
    <div class="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
      <div class="flex items-center gap-2">
        <span
          class="rounded bg-[var(--ink-primary)] px-1.5 py-0.5 font-mono-tech text-xs font-bold text-[var(--surface-desk)]"
        >
          {{ config.indexLabel }}
        </span>
        <span class="text-sm sm:text-base font-black tracking-wide text-[var(--ink-primary)]">
          {{ config.title }}
        </span>
      </div>

      <!-- 一鍵直覺點選檔位（免學習直接操作） -->
      <div class="flex flex-wrap gap-1 sm:gap-1.5">
        <button
          v-for="(preset, idx) in config.presets"
          :key="preset.label"
          type="button"
          class="cursor-pointer rounded border border-[var(--border-hardware)] px-2 py-0.5 sm:px-2.5 sm:py-1 text-xs font-bold transition-colors"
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

    <!-- KOSMA 風格毫米刻度滑軌 -->
    <div
      class="relative mt-2 sm:mt-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-track-well)] px-3 py-2 sm:py-2.5"
      @wheel.prevent="onWheel"
    >
      <span
        class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xs sm:text-sm font-black tracking-widest text-[var(--ink-primary)] opacity-10"
      >
        {{ config.watermark }}
      </span>
      <div class="ruler-ticks pointer-events-none absolute inset-x-4 top-1 h-2"></div>
      <input
        type="range"
        min="0"
        max="100"
        :value="modelValue"
        :aria-label="config.title"
        class="physical-slider relative z-10 w-full"
        @input="onInput"
      />
    </div>
  </div>
</template>
