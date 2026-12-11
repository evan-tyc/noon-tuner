<script setup>
import { computed, reactive, ref } from 'vue'
import BrassKnob from './components/BrassKnob.vue'
import OscilloscopePanel from './components/OscilloscopePanel.vue'
import { computeResonance, crystallizeMeal } from './data/meals.js'

const params = reactive({
  inertia: 50,
  lipid: 50,
  budget: 50,
})

const isMuted = ref(false)
const isCrystallizing = ref(false)
const currentMeal = ref(null)

const resonance = computed(() => computeResonance(params))

function resetKnobs() {
  params.inertia = 50
  params.lipid = 50
  params.budget = 50
  currentMeal.value = null
}

function handlePreviewCrystallize() {
  currentMeal.value = crystallizeMeal(params, currentMeal.value?.id || null)
}
</script>

<template>
  <main class="min-h-screen flex items-center justify-center p-4 sm:p-6 bg-[var(--lab-chassis)]">
    <section
      class="relative w-full max-w-4xl rounded-2xl border-2 border-[var(--lab-brass)] bg-[var(--lab-panel)] p-5 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
    >
      <!-- 四角裝飾螺絲 -->
      <span
        class="pointer-events-none absolute left-3 top-3 h-3 w-3 rounded-full border border-[#5d4415] bg-[var(--lab-brass)]/75"
      ></span>
      <span
        class="pointer-events-none absolute right-3 top-3 h-3 w-3 rounded-full border border-[#5d4415] bg-[var(--lab-brass)]/75"
      ></span>
      <span
        class="pointer-events-none absolute left-3 bottom-3 h-3 w-3 rounded-full border border-[#5d4415] bg-[var(--lab-brass)]/75"
      ></span>
      <span
        class="pointer-events-none absolute right-3 bottom-3 h-3 w-3 rounded-full border border-[#5d4415] bg-[var(--lab-brass)]/75"
      ></span>

      <!-- 頂部機型銘牌與控制撥桿 -->
      <header
        class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[var(--lab-brass)]/35 pb-4"
      >
        <div>
          <p class="font-mono-tech text-xs tracking-widest text-[var(--lab-brass-bright)] uppercase">
            MNL-04 // MAD NUTRITION LAB
          </p>
          <h1 class="font-display mt-0.5 text-2xl sm:text-3xl font-bold tracking-wide text-[#f2f0e6]">
            瘋狂營養化學室
          </h1>
        </div>

        <div class="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            class="cursor-pointer rounded-lg border border-[var(--lab-brass)]/45 bg-black/30 px-3 py-1.5 font-mono-tech text-xs text-[#d6ded1] hover:border-[var(--lab-brass-bright)] hover:text-white transition-colors"
            @click="resetKnobs"
          >
            重置反應槽
          </button>

          <button
            type="button"
            class="cursor-pointer rounded-lg border border-[var(--lab-brass)]/45 bg-black/30 px-3 py-1.5 font-mono-tech text-xs transition-colors"
            :class="isMuted ? 'text-[#98a496]' : 'text-[var(--lab-phosphor)] border-[var(--lab-phosphor)]/40'"
            @click="isMuted = !isMuted"
          >
            {{ isMuted ? '音效：靜音中' : '音效：待命' }}
          </button>
        </div>
      </header>

      <!-- 示波器與總共振指針區 -->
      <div class="mt-5">
        <OscilloscopePanel
          :inertia="params.inertia"
          :lipid="params.lipid"
          :budget="params.budget"
          :resonance="resonance"
          :is-crystallizing="isCrystallizing"
        />
      </div>

      <!-- 三顆黃銅旋鈕調配區 -->
      <div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <BrassKnob
          v-model="params.inertia"
          code="DIAL-A // INERTIA"
          label="移動惰性"
          low-label="勤勞探險"
          mid-label="日常散步"
          high-label="足不出戶"
        />
        <BrassKnob
          v-model="params.lipid"
          code="DIAL-B // LIPID"
          label="罪惡油脂"
          low-label="贖罪清淡"
          mid-label="日常均衡"
          high-label="爆卡放縱"
        />
        <BrassKnob
          v-model="params.budget"
          code="DIAL-C // BUDGET"
          label="月底荷包"
          low-label="銅板求生"
          mid-label="合理區間"
          high-label="剛發薪水"
        />
      </div>

      <!-- 底部結晶釋放按鈕 -->
      <div class="mt-6 flex flex-col items-center gap-3">
        <button
          type="button"
          class="cursor-pointer w-full sm:w-auto min-w-[260px] rounded-xl border-2 border-[var(--lab-brass-bright)] bg-gradient-to-b from-[#d8ad4d] to-[#9a7122] px-8 py-3.5 font-display text-lg font-bold tracking-wider text-[#141916] shadow-[0_8px_24px_rgba(200,155,60,0.35)] hover:brightness-110 active:translate-y-0.5 transition-all"
          @click="handlePreviewCrystallize"
        >
          啟動結晶釋放
        </button>

        <!-- 階段 2 結果即時預覽區（階段 3 將替換為感熱紙報告單） -->
        <div
          v-if="currentMeal"
          class="w-full rounded-xl border border-[var(--lab-phosphor)]/40 bg-black/40 p-4 text-sm text-[#e6eadf]"
        >
          <p class="font-mono-tech text-xs text-[var(--lab-phosphor)]">
            CRYSTAL SAMPLE // {{ currentMeal.id.toUpperCase() }} ({{ currentMeal.priceLabel }})
          </p>
          <p class="font-display mt-1 text-lg font-bold text-[#f2f0e6]">
            {{ currentMeal.name }}
          </p>
          <p class="mt-1 text-xs leading-relaxed text-[#cfd6c9]">
            {{ currentMeal.comment }}
          </p>
          <p class="mt-1.5 font-mono-tech text-xs text-[var(--lab-amber)]">
            嗜睡風險：{{ currentMeal.sleepRisk }}
          </p>
        </div>
      </div>
    </section>
  </main>
</template>
