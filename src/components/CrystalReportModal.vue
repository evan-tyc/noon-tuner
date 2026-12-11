<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { Draggable, InertiaPlugin, gsap } from '../utils/gsapSetup.js'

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

const emit = defineEmits(['close', 'retry', 'burst'])

const modalRootRef = ref(null)
const peekRef = ref(null)
const ticketRef = ref(null)
const stampRectRef = ref(null)
const stampCheckRef = ref(null)

// 'peek'：半截紙頭待機；'revealed'：完整小票展開
const stage = ref('peek')

let peekCtx = null
let ticketCtx = null
let isFlingingOut = false
let backdropPointerDown = false

function onBackdropPointerDown(event) {
  backdropPointerDown = event.target === event.currentTarget
}

function onBackdropClick(event) {
  const shouldClose = backdropPointerDown && event.target === event.currentTarget
  backdropPointerDown = false
  if (shouldClose) {
    emit('close')
  }
}

const googleMapsUrl = computed(() => {
  if (!props.meal?.mapQuery) return 'https://www.google.com/maps'
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(props.meal.mapQuery)}`
})

function cleanupPeek() {
  if (peekCtx) {
    peekCtx.revert()
    peekCtx = null
  }
}

function cleanupTicket() {
  if (ticketRef.value) {
    InertiaPlugin.untrack(ticketRef.value)
  }
  if (ticketCtx) {
    ticketCtx.revert()
    ticketCtx = null
  }
}

async function setupPeekInteraction() {
  cleanupTicket()
  cleanupPeek()
  await nextTick()
  if (!peekRef.value) return

  let peekTriggered = false

  peekCtx = gsap.context(() => {
    gsap.fromTo(
      peekRef.value,
      { y: -32, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' }
    )

    Draggable.create(peekRef.value, {
      type: 'y',
      bounds: { minY: 0, maxY: 96 },
      minimumMovement: 6,
      edgeResistance: 0.75,
      allowNativeTouchScrolling: false,
      onClick() {
        if (peekTriggered || stage.value !== 'peek') return
        peekTriggered = true
        requestAnimationFrame(() => revealTicket())
      },
      onDrag() {
        if (!peekTriggered && this.y >= 42) {
          peekTriggered = true
          this.endDrag()
          requestAnimationFrame(() => revealTicket())
        }
      },
      onDragEnd() {
        if (peekTriggered || stage.value !== 'peek') return
        if (this.y >= 42) {
          peekTriggered = true
          requestAnimationFrame(() => revealTicket())
        } else {
          gsap.to(peekRef.value, {
            x: 0,
            y: 0,
            duration: 0.28,
            ease: 'elastic.out(1, 0.6)',
            overwrite: 'auto',
          })
        }
      },
    })
  }, modalRootRef.value)
}

async function setupRevealedTicket() {
  cleanupPeek()
  cleanupTicket()
  isFlingingOut = false
  await nextTick()
  if (!ticketRef.value) return

  emit('burst')

  ticketCtx = gsap.context(() => {
    gsap.fromTo(
      ticketRef.value,
      { y: -48, x: 0, rotation: 0, opacity: 0, scale: 0.94 },
      { y: 0, x: 0, rotation: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.45)' }
    )

    const stampTargets = [stampRectRef.value, stampCheckRef.value].filter(Boolean)
    if (stampTargets.length > 0) {
      gsap.fromTo(
        stampTargets,
        { drawSVG: '0%' },
        { drawSVG: '100%', duration: 0.48, stagger: 0.12, delay: 0.16, ease: 'power2.out' }
      )
    }

    Draggable.create(ticketRef.value, {
      type: 'x',
      dragClickables: false,
      edgeResistance: 0.5,
      onDrag() {
        gsap.set(ticketRef.value, { rotation: this.x * 0.04 })
      },
      onDragEnd() {
        if (isFlingingOut) return
        const vx = InertiaPlugin.getVelocity(ticketRef.value, 'x') || 0
        if (Math.abs(this.x) > 90 || Math.abs(vx) > 480) {
          isFlingingOut = true
          const dir = (Math.abs(this.x) > 20 ? this.x : vx) >= 0 ? 1 : -1
          gsap.to(ticketRef.value, {
            x: dir * 420,
            rotation: dir * 18,
            opacity: 0,
            duration: 0.2,
            ease: 'power2.in',
            onComplete: () => {
              emit('retry')
            },
          })
        } else {
          gsap.to(ticketRef.value, {
            x: 0,
            rotation: 0,
            duration: 0.3,
            ease: 'back.out(1.6)',
            overwrite: 'auto',
          })
        }
      },
    })
    InertiaPlugin.track(ticketRef.value, 'x')
  }, modalRootRef.value)
}

function revealTicket() {
  if (stage.value === 'revealed') return
  stage.value = 'revealed'
  setupRevealedTicket()
}

function onPeekKeyDown(event) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    revealTicket()
  }
}

watch(
  () => props.meal?.id,
  (newId, oldId) => {
    if (!newId) {
      cleanupPeek()
      cleanupTicket()
      stage.value = 'peek'
      return
    }
    if (!oldId) {
      stage.value = 'peek'
      setupPeekInteraction()
    } else if (stage.value === 'revealed') {
      setupRevealedTicket()
    } else {
      setupPeekInteraction()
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
  cleanupPeek()
  cleanupTicket()
})
</script>

<template>
  <div
    v-if="meal"
    ref="modalRootRef"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs overflow-hidden"
    role="dialog"
    aria-modal="true"
    aria-label="今日午餐出單小票"
    @pointerdown="onBackdropPointerDown"
    @click="onBackdropClick"
  >
    <!-- 第一段：出紙口半截小票待機（輕拉 42px 或直接點一下立即出票） -->
    <div v-if="stage === 'peek'" class="relative flex w-full max-w-sm flex-col items-center">
      <!-- 出紙口金屬槽 -->
      <div
        class="relative z-20 h-5 w-64 rounded-full border-2 border-[var(--border-hardware)] bg-[var(--surface-track-slot)] shadow-lg"
      ></div>

      <div
        ref="peekRef"
        role="button"
        tabindex="0"
        class="-mt-2 w-72 cursor-grab active:cursor-grabbing touch-none select-none focus:outline-none"
        @keydown="onPeekKeyDown"
      >
        <div class="bg-[var(--surface-receipt)] px-5 pb-4 pt-6 text-center text-[var(--ink-primary)] shadow-2xl border-x border-[var(--border-subtle)]">
          <p class="font-mono-tech text-xs font-bold tracking-widest text-[var(--wood-mid)]">
            ORDER TICKET READY
          </p>
          <p class="font-display mt-1.5 text-lg font-black text-[var(--ink-primary)]">
            午餐小票已就緒
          </p>
          <div class="my-3 border-t-2 border-dashed border-[var(--border-receipt)]"></div>
          <p
            class="inline-block rounded-full border border-[var(--accent-primary)] bg-[var(--surface-ticket-highlight)] px-3 py-1 text-xs font-bold text-[var(--accent-primary)]"
          >
            往下輕拉或點一下立即出票
          </p>
        </div>
        <div class="receipt-serrated-bottom"></div>
      </div>
    </div>

    <!-- 第二段：完整出票小票（含 DrawSVG 蓋章與左右甩飛換菜） -->
    <div
      v-else
      ref="ticketRef"
      class="relative w-full max-w-sm cursor-grab active:cursor-grabbing touch-pan-y select-none"
    >
      <!-- 燕尾夾造型 -->
      <div
        class="mx-auto -mb-1.5 flex h-6 w-12 items-center justify-center rounded-t-md border-2 border-[var(--border-hardware)] bg-[var(--border-hardware)]"
      >
        <div class="h-2 w-6 rounded-full border border-[var(--ink-on-dark-muted)]"></div>
      </div>

      <div class="receipt-serrated-top"></div>

      <article class="bg-[var(--surface-receipt)] px-5 py-4 text-[var(--ink-primary)] shadow-2xl">
        <!-- 抬頭與 DrawSVG 手繪蓋章 -->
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

          <div class="relative -rotate-6 px-2.5 py-1">
            <svg
              viewBox="0 0 88 32"
              class="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <rect
                ref="stampRectRef"
                x="2"
                y="2"
                width="84"
                height="28"
                rx="4"
                fill="none"
                stroke="var(--accent-primary)"
                stroke-width="2.2"
              />
              <path
                ref="stampCheckRef"
                d="M 10,16 L 15,21 L 23,11"
                fill="none"
                stroke="var(--accent-primary)"
                stroke-width="2.4"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <span class="relative pl-5 text-xs font-black text-[var(--accent-primary)]">
              準時放飯
            </span>
          </div>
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

        <!-- 本次滑軌數值 -->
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

          <p class="mt-0.5 text-center text-xs text-[var(--ink-muted)]">
            可左右甩飛小票直接換下一道
          </p>
        </div>
      </article>

      <div class="receipt-serrated-bottom"></div>
    </div>
  </div>
</template>
