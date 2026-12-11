<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import gsap from 'gsap'

const props = defineProps({
  meal: {
    type: Object,
    default: null,
  },
  params: {
    type: Object,
    required: true,
  },
  resonanceValue: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['close', 'retry'])

const paperRef = ref(null)
let entranceTween = null

const googleMapsUrl = computed(() => {
  if (!props.meal?.mapQuery) return 'https://www.google.com/maps'
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(props.meal.mapQuery)}`
})

function playPaperPrintMotion() {
  if (!paperRef.value) return
  gsap.killTweensOf(paperRef.value)
  entranceTween = gsap.fromTo(
    paperRef.value,
    { y: -42, opacity: 0, scale: 0.96 },
    { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.4)' }
  )
}

watch(
  () => props.meal?.id,
  async (newId) => {
    if (newId) {
      await nextTick()
      playPaperPrintMotion()
    }
  },
  { immediate: true }
)

function onKeyDown(event) {
  if (event.key === 'Escape' && props.meal) {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
  if (entranceTween) {
    entranceTween.kill()
    entranceTween = null
  }
  if (paperRef.value) {
    gsap.killTweensOf(paperRef.value)
  }
})
</script>

<template>
  <div
    v-if="meal"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
    role="dialog"
    aria-modal="true"
    aria-label="今日午餐結晶報告單"
    @click.self="emit('close')"
  >
    <article
      ref="paperRef"
      class="relative w-full max-w-md overflow-hidden rounded-lg border-2 border-[#c8bea6] bg-[var(--lab-receipt)] text-[#1f241f] shadow-[0_24px_60px_rgba(0,0,0,0.8)]"
    >
      <!-- 頂部感熱紙出紙齒孔裝飾 -->
      <div
        class="h-3 w-full border-b border-dashed border-[#a99f86]"
        style="background: repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(31, 36, 31, 0.08) 10px, rgba(31, 36, 31, 0.08) 16px)"
      ></div>

      <div class="p-5 sm:p-6">
        <!-- 抬頭與合格印章 -->
        <div class="flex items-start justify-between border-b-2 border-dashed border-[#9f957d] pb-3">
          <div>
            <p class="font-mono-tech text-[11px] tracking-widest text-[#615a4a]">
              LAB SPECIMEN RECEIPT
            </p>
            <h2 class="font-display mt-0.5 text-lg font-bold tracking-wide text-[#1a221c]">
              營養結晶檢驗報告單
            </h2>
          </div>

          <span
            class="rotate-[-6deg] rounded border-2 border-[#8c2d19] px-2.5 py-0.5 font-mono-tech text-xs font-bold tracking-wider text-[#8c2d19]"
          >
            結晶合格
          </span>
        </div>

        <!-- 樣本編號與共振度 -->
        <div class="mt-3 flex items-center justify-between font-mono-tech text-xs text-[#544d3e]">
          <span>SAMPLE: {{ meal.id.toUpperCase() }}</span>
          <span>RESONANCE: {{ resonanceValue }}%</span>
        </div>

        <!-- 結晶料理主名稱 -->
        <div class="mt-3 rounded-md border border-[#c7bda4] bg-white/55 px-4 py-3.5">
          <p class="font-mono-tech text-[11px] uppercase tracking-wider text-[#6e6654]">
            TARGET CRYSTALLIZATION
          </p>
          <p class="font-display mt-1 text-xl sm:text-2xl font-bold leading-snug text-[#141916]">
            {{ meal.name }}
          </p>
        </div>

        <!-- 本次旋鈕配方讀數 -->
        <div class="mt-4 grid grid-cols-3 gap-2 text-center">
          <div class="rounded border border-[#cbc1a9] bg-[#ebe4d2] px-2 py-1.5">
            <p class="text-[10px] text-[#5e5747]">移動惰性</p>
            <p class="font-mono-tech text-sm font-bold text-[#1f241f]">{{ params.inertia }}</p>
          </div>
          <div class="rounded border border-[#cbc1a9] bg-[#ebe4d2] px-2 py-1.5">
            <p class="text-[10px] text-[#5e5747]">罪惡油脂</p>
            <p class="font-mono-tech text-sm font-bold text-[#1f241f]">{{ params.lipid }}</p>
          </div>
          <div class="rounded border border-[#cbc1a9] bg-[#ebe4d2] px-2 py-1.5">
            <p class="text-[10px] text-[#5e5747]">月底荷包</p>
            <p class="font-mono-tech text-sm font-bold text-[#1f241f]">{{ params.budget }}</p>
          </div>
        </div>

        <!-- 檢驗明細與社畜評語 -->
        <dl class="mt-4 space-y-2.5 border-t border-dashed border-[#9f957d] pt-3.5 text-sm">
          <div class="flex items-center justify-between">
            <dt class="text-xs font-medium text-[#5e5747]">預估花費區間</dt>
            <dd class="font-mono-tech font-bold text-[#1f241f]">{{ meal.priceLabel }}</dd>
          </div>
          <div class="flex items-center justify-between">
            <dt class="text-xs font-medium text-[#5e5747]">午後嗜睡警報</dt>
            <dd class="text-xs font-bold text-[#8c2d19]">{{ meal.sleepRisk }}</dd>
          </div>
          <div class="rounded border border-[#cfc6b0] bg-[#ebe4d2]/75 p-3">
            <dt class="font-mono-tech text-[10px] tracking-wider text-[#665e4d]">LAB COMMENT</dt>
            <dd class="mt-1 text-xs sm:text-sm leading-relaxed text-[#242b24]">
              {{ meal.comment }}
            </dd>
          </div>
        </dl>

        <!-- 操作按鈕區 -->
        <div class="mt-5 flex flex-col gap-2.5">
          <a
            :href="googleMapsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="flex w-full items-center justify-center rounded-lg bg-[#1c3b28] px-4 py-3 font-display text-sm font-bold tracking-wide text-[#f4efe1] shadow hover:bg-[#244d34] transition-colors"
          >
            在 Google Maps 搜尋附近這道菜
          </a>

          <div class="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              class="cursor-pointer rounded-lg border border-[#8e846c] bg-transparent px-3 py-2 text-xs font-bold text-[#2f362f] hover:bg-black/5 transition-colors"
              @click="emit('retry')"
            >
              同配方再抽一次
            </button>
            <button
              type="button"
              class="cursor-pointer rounded-lg border border-[#8e846c] bg-[#dfd6bf] px-3 py-2 text-xs font-bold text-[#1f241f] hover:bg-[#d3c8ad] transition-colors"
              @click="emit('close')"
            >
              再做一次實驗
            </button>
          </div>
        </div>
      </div>

      <!-- 底部虛線收尾 -->
      <div
        class="h-2.5 w-full border-t border-dashed border-[#a99f86]"
        style="background: repeating-linear-gradient(90deg, transparent, transparent 8px, rgba(31, 36, 31, 0.06) 8px, rgba(31, 36, 31, 0.06) 14px)"
      ></div>
    </article>
  </div>
</template>
