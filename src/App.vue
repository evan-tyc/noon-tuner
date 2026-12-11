<script setup>
import { computed, onUnmounted, reactive, ref } from 'vue'
import gsap from 'gsap'
import FlavorDisplayWindow from './components/FlavorDisplayWindow.vue'
import TactileSlider from './components/TactileSlider.vue'
import CrystalReportModal from './components/CrystalReportModal.vue'
import { INITIAL_PARAMS, SLIDER_CONFIGS } from './data/labConfig.js'
import { analyzeCraving, crystallizeMeal } from './data/meals.js'
import { useLabAudio } from './composables/useLabAudio.js'

const params = reactive({ ...INITIAL_PARAMS })

const chassisRef = ref(null)
const flashRef = ref(null)
const isCrystallizing = ref(false)
const currentMeal = ref(null)
const showReport = ref(false)

let serveTimeline = null

const { isMuted, toggleMute, playKnobClick, playCrystallizeSound } = useLabAudio()
const craving = computed(() => analyzeCraving(params))

function resetAll() {
  if (isCrystallizing.value) return
  Object.assign(params, INITIAL_PARAMS)
  currentMeal.value = null
  showReport.value = false
  playKnobClick()
}

function triggerServe() {
  if (isCrystallizing.value) return

  isCrystallizing.value = true
  showReport.value = false
  playCrystallizeSound()

  if (serveTimeline) {
    serveTimeline.kill()
  }

  serveTimeline = gsap.timeline({
    onComplete: () => {
      currentMeal.value = crystallizeMeal(params, currentMeal.value?.id || null)
      isCrystallizing.value = false
      showReport.value = true
    },
  })

  if (chassisRef.value) {
    serveTimeline.to(chassisRef.value, {
      x: 3,
      y: -2,
      duration: 0.055,
      repeat: 7,
      yoyo: true,
      ease: 'power1.inOut',
      clearProps: 'x,y',
    })
  }

  if (flashRef.value) {
    serveTimeline.fromTo(
      flashRef.value,
      { opacity: 0 },
      { opacity: 0.25, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out' },
      0.4
    )
  }
}

function handleRetrySameFormula() {
  playCrystallizeSound()
  currentMeal.value = crystallizeMeal(params, currentMeal.value?.id || null)
}

function handleCloseReport() {
  showReport.value = false
}

onUnmounted(() => {
  if (serveTimeline) {
    serveTimeline.kill()
    serveTimeline = null
  }
})
</script>

<template>
  <main
    class="desk-surface min-h-[100dvh] w-full overflow-x-hidden flex flex-col sm:items-center sm:justify-center sm:p-6"
  >
    <!-- 實體午餐調理機：手機版滿版 100dvh 掌機，桌面版居中帶胡桃木護條 -->
    <section
      ref="chassisRef"
      class="relative flex-1 sm:flex-initial min-h-[100dvh] sm:min-h-0 w-full max-w-3xl flex flex-col sm:flex-row overflow-hidden rounded-none sm:rounded-2xl border-0 sm:border-2 border-[var(--border-hardware)] bg-[var(--surface-chassis)] sm:shadow-[0_22px_50px_rgba(68,45,24,0.22)]"
    >
      <!-- 出餐暖色充能閃光層 -->
      <div
        ref="flashRef"
        class="pointer-events-none absolute inset-0 z-20 bg-[var(--accent-warm)] opacity-0"
      ></div>

      <!-- 左側胡桃木護條（桌面顯示） -->
      <div class="wood-strip hidden w-4 shrink-0 border-r border-[var(--wood-dark)] sm:block"></div>

      <!-- 主面板 -->
      <div
        class="relative z-10 flex-1 flex flex-col justify-between gap-2.5 sm:gap-5 px-3.5 pt-3 safe-bottom sm:p-6"
      >
        <!-- 頂部：3 秒破題抬頭＋控制小按鍵 -->
        <header
          class="flex items-start justify-between gap-3 border-b-2 border-[var(--border-subtle)] pb-2.5 sm:pb-4"
        >
          <div class="min-w-0 space-y-1">
            <div class="flex flex-wrap items-center gap-2">
              <span
                class="inline-block rounded bg-[var(--accent-primary)] px-2 py-0.5 text-xs font-bold tracking-wider text-[var(--ink-on-accent)]"
              >
                今日午餐調理機
              </span>
              <span
                class="hidden sm:inline-block font-mono-tech text-xs font-semibold tracking-wide text-[var(--ink-muted)]"
              >
                LUNCH ALCHEMY UNIT
              </span>
            </div>
            <h1 class="font-display text-xl sm:text-3xl font-black tracking-tight text-[var(--ink-primary)]">
              瘋狂營養化學室
            </h1>
            <p class="text-xs sm:text-sm font-medium text-[var(--ink-secondary)]">
              點選或拉動此刻的飢餓狀態，一鍵決定中午吃什麼。
            </p>
          </div>

          <div class="flex shrink-0 flex-col items-end gap-2">
            <!-- 喇叭點陣孔（桌面顯示） -->
            <div
              class="speaker-grille hidden sm:block h-10 w-24 rounded-md border border-[var(--border-subtle)] bg-[var(--surface-track-well)]"
            ></div>

            <div class="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                :disabled="isCrystallizing"
                class="cursor-pointer rounded-md border-2 border-[var(--border-hardware)] bg-[var(--surface-desk)] px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs font-bold text-[var(--ink-primary)] shadow-[0_2px_0_var(--border-hardware)] active:translate-y-0.5 active:shadow-none disabled:opacity-50"
                @click="resetAll"
              >
                重設
              </button>
              <button
                type="button"
                class="cursor-pointer rounded-md border-2 border-[var(--border-hardware)] px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs font-bold shadow-[0_2px_0_var(--border-hardware)] active:translate-y-0.5 active:shadow-none"
                :style="{
                  backgroundColor: isMuted ? 'var(--surface-plate)' : 'var(--border-hardware)',
                  color: isMuted ? 'var(--ink-muted)' : 'var(--ink-on-dark)',
                }"
                @click="toggleMute"
              >
                {{ isMuted ? '靜音中' : '音效開' }}
              </button>
            </div>
          </div>
        </header>

        <!-- 黑底風味顯示窗 -->
        <FlavorDisplayWindow
          :inertia="params.inertia"
          :lipid="params.lipid"
          :budget="params.budget"
          :craving="craving"
          :is-crystallizing="isCrystallizing"
        />

        <!-- 三條實體機械滑軌（由設定檔動態生成） -->
        <div class="flex flex-col gap-2 sm:gap-3.5">
          <TactileSlider
            v-for="cfg in SLIDER_CONFIGS"
            :key="cfg.key"
            v-model="params[cfg.key]"
            :config="cfg"
            @tick="playKnobClick"
          />
        </div>

        <!-- 底部鮮橘實體出餐主鍵 -->
        <div class="pt-0.5 sm:pt-1 flex justify-center">
          <button
            type="button"
            :disabled="isCrystallizing"
            class="cursor-pointer w-full sm:w-auto sm:min-w-[300px] rounded-xl border-2 border-[var(--border-hardware)] bg-[var(--accent-primary)] px-6 py-3 sm:py-3.5 font-display text-base sm:text-lg font-black tracking-wider text-[var(--ink-on-accent)] shadow-[0_5px_0_var(--border-hardware)] hover:brightness-105 active:translate-y-1 active:shadow-[0_2px_0_var(--border-hardware)] disabled:cursor-wait disabled:opacity-80"
            @click="triggerServe"
          >
            {{ isCrystallizing ? '熱騰騰出餐中...' : '調好了，按下出餐！' }}
          </button>
        </div>
      </div>

      <!-- 右側胡桃木護條（桌面顯示） -->
      <div class="wood-strip hidden w-4 shrink-0 border-l border-[var(--wood-dark)] sm:block"></div>
    </section>

    <CrystalReportModal
      v-if="showReport"
      :meal="currentMeal"
      :params="params"
      :craving="craving"
      @close="handleCloseReport"
      @retry="handleRetrySameFormula"
    />
  </main>
</template>
