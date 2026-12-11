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
  craving: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['close', 'retry'])

const ticketRef = ref(null)
let entranceTween = null

const googleMapsUrl = computed(() => {
  if (!props.meal?.mapQuery) return 'https://www.google.com/maps'
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(props.meal.mapQuery)}`
})

function playTicketSlideIn() {
  if (!ticketRef.value) return
  gsap.killTweensOf(ticketRef.value)
  entranceTween = gsap.fromTo(
    ticketRef.value,
    { y: -36, opacity: 0, scale: 0.96 },
    { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.45)' }
  )
}

watch(
  () => props.meal?.id,
  async (newId) => {
    if (newId) {
      await nextTick()
      playTicketSlideIn()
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
  if (ticketRef.value) {
    gsap.killTweensOf(ticketRef.value)
  }
})
</script>

<template>
  <div
    v-if="meal"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
    role="dialog"
    aria-modal="true"
    aria-label="今日午餐出單小票"
    @click.self="emit('close')"
  >
    <div ref="ticketRef" class="relative w-full max-w-sm">
      <!-- 燕尾夾造型 -->
      <div
        class="mx-auto -mb-1.5 flex h-6 w-12 items-center justify-center rounded-t-md border-2 border-[var(--border-hardware)] bg-[var(--border-hardware)]"
      >
        <div class="h-2 w-6 rounded-full border border-[var(--ink-on-dark-muted)]"></div>
      </div>

      <div class="receipt-serrated-top"></div>

      <article
        class="bg-[var(--surface-receipt)] px-5 py-4 text-[var(--ink-primary)] shadow-2xl"
      >
        <!-- 抬頭與準時放飯印章 -->
        <div
          class="flex items-start justify-between border-b-2 border-dashed border-[var(--border-receipt)] pb-3"
        >
          <div>
            <p class="font-mono-tech text-xs font-bold tracking-widest text-[var(--wood-mid)]">
              ORDER TICKET // {{ craving.moodBadge }}
            </p>
            <h2 class="font-display mt-0.5 text-lg font-black text-[var(--ink-primary)]">
              今日中午就吃這道
            </h2>
          </div>

          <span
            class="-rotate-6 rounded border-2 border-[var(--accent-primary)] px-2 py-0.5 text-xs font-black text-[var(--accent-primary)]"
          >
            準時放飯
          </span>
        </div>

        <!-- 餐點名稱高亮區 -->
        <div
          class="mt-3 rounded-lg border-2 border-[var(--border-hardware)] bg-[var(--surface-ticket-highlight)] p-3.5"
        >
          <p class="text-xl font-black leading-snug text-[var(--ink-primary)]">
            {{ meal.name }}
          </p>
          <p class="mt-1 font-mono-tech text-xs font-bold text-[var(--wood-mid)]">
            預估消費：{{ meal.priceLabel }}
          </p>
        </div>

        <!-- 本次配方數值 -->
        <div class="mt-3 grid grid-cols-3 gap-2 text-center">
          <div class="rounded border border-[var(--border-receipt)] bg-[var(--surface-desk)] px-2 py-1">
            <p class="text-xs text-[var(--ink-muted)]">想走多遠</p>
            <p class="font-mono-tech text-sm font-bold text-[var(--ink-primary)]">{{ params.inertia }}</p>
          </div>
          <div class="rounded border border-[var(--border-receipt)] bg-[var(--surface-desk)] px-2 py-1">
            <p class="text-xs text-[var(--ink-muted)]">罪惡程度</p>
            <p class="font-mono-tech text-sm font-bold text-[var(--ink-primary)]">{{ params.lipid }}</p>
          </div>
          <div class="rounded border border-[var(--border-receipt)] bg-[var(--surface-desk)] px-2 py-1">
            <p class="text-xs text-[var(--ink-muted)]">荷包防線</p>
            <p class="font-mono-tech text-sm font-bold text-[var(--ink-primary)]">{{ params.budget }}</p>
          </div>
        </div>

        <p class="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {{ meal.comment }}
        </p>
        <p class="mt-2 text-xs font-bold text-[var(--accent-primary)]">
          午後嗜睡警報：{{ meal.sleepRisk }}
        </p>

        <!-- 條碼裝飾 -->
        <div class="mt-3.5 border-t border-dashed border-[var(--border-receipt)] pt-3">
          <div class="barcode-stripes h-7 w-full opacity-85"></div>
          <p class="mt-1 text-center font-mono-tech text-xs tracking-widest text-[var(--ink-muted)]">
            SAMPLE {{ meal.id.toUpperCase() }} // READY TO EAT
          </p>
        </div>

        <!-- 操作按鈕 -->
        <div class="mt-4 flex flex-col gap-2">
          <a
            :href="googleMapsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="block w-full rounded-lg border-2 border-[var(--border-hardware)] bg-[var(--accent-primary)] py-2.5 text-center text-sm font-black text-[var(--ink-on-accent)] shadow-[0_3px_0_var(--border-hardware)] hover:brightness-105"
          >
            在 Google Maps 搜尋附近這道菜
          </a>

          <div class="grid grid-cols-2 gap-2">
            <button
              type="button"
              class="cursor-pointer rounded-lg border-2 border-[var(--border-hardware)] bg-[var(--surface-desk)] py-2 text-xs font-bold text-[var(--ink-primary)] hover:brightness-95"
              @click="emit('retry')"
            >
              手氣不好換一道
            </button>
            <button
              type="button"
              class="cursor-pointer rounded-lg border-2 border-[var(--border-hardware)] bg-[var(--surface-plate)] py-2 text-xs font-bold text-[var(--ink-primary)] hover:brightness-95"
              @click="emit('close')"
            >
              回去再調一下
            </button>
          </div>
        </div>
      </article>

      <div class="receipt-serrated-bottom"></div>
    </div>
  </div>
</template>
