<script setup>
import { nextTick, onBeforeUpdate, onUnmounted, ref, watch } from 'vue'
import { gsap } from '../utils/gsapSetup.js'

const props = defineProps({
  burstKey: {
    type: Number,
    default: 0,
  },
  burstMode: {
    type: String,
    default: 'food',
  },
})

const containerRef = ref(null)
const particleRefs = ref([])

const FOOD_PARTICLES = [
  { shape: 'square', colorVar: '--accent-warm', size: 12 },
  { shape: 'circle', colorVar: '--accent-primary', size: 11 },
  { shape: 'pill', colorVar: '--accent-fresh', size: 13 },
  { shape: 'strip', colorVar: '--ink-on-dark', size: 10 },
  { shape: 'square', colorVar: '--accent-primary', size: 10 },
  { shape: 'circle', colorVar: '--accent-warm', size: 13 },
  { shape: 'pill', colorVar: '--accent-fresh', size: 11 },
  { shape: 'strip', colorVar: '--accent-warm', size: 12 },
  { shape: 'square', colorVar: '--accent-fresh', size: 11 },
  { shape: 'circle', colorVar: '--accent-primary', size: 9 },
  { shape: 'pill', colorVar: '--accent-warm', size: 14 },
  { shape: 'strip', colorVar: '--ink-on-dark', size: 11 },
  { shape: 'square', colorVar: '--accent-warm', size: 10 },
  { shape: 'circle', colorVar: '--accent-fresh', size: 12 },
  { shape: 'pill', colorVar: '--accent-primary', size: 12 },
  { shape: 'strip', colorVar: '--accent-warm', size: 10 },
  { shape: 'square', colorVar: '--accent-primary', size: 11 },
  { shape: 'circle', colorVar: '--accent-warm', size: 10 },
]

const COIN_PARTICLES = Array.from({ length: 16 }, (_, idx) => ({
  shape: 'coin',
  colorVar: idx % 3 === 0 ? '--knob-cap-top' : '--accent-warm',
  size: 13 + (idx % 3) * 2,
}))

let ctx = null

onBeforeUpdate(() => {
  particleRefs.value = []
})

function setParticleRef(el, idx) {
  if (el) {
    particleRefs.value[idx] = el
  }
}

function triggerBurst() {
  if (!containerRef.value) return

  if (ctx) {
    ctx.revert()
  }

  const isCoins = props.burstMode === 'coins'
  const count = isCoins ? COIN_PARTICLES.length : FOOD_PARTICLES.length

  ctx = gsap.context(() => {
    const startX = window.innerWidth * 0.5
    const startY = window.innerHeight * (isCoins ? 0.28 : 0.42)

    for (let idx = 0; idx < count; idx += 1) {
      const el = particleRefs.value[idx]
      if (!el) continue

      const angle = isCoins ? gsap.utils.random(-150, -30) : gsap.utils.random(-145, -35)
      const velocity = isCoins ? gsap.utils.random(240, 480) : gsap.utils.random(280, 560)
      const spin = isCoins ? gsap.utils.random(180, 540) : gsap.utils.random(-360, 360)

      gsap.set(el, {
        x: startX + gsap.utils.random(isCoins ? -85 : -28, isCoins ? 85 : 28),
        y: startY + gsap.utils.random(-12, 12),
        scale: gsap.utils.random(0.85, 1.2),
        rotation: gsap.utils.random(0, 180),
        opacity: 1,
      })

      gsap.to(el, {
        duration: isCoins ? 0.95 : 1.05,
        physics2D: {
          velocity,
          angle,
          gravity: isCoins ? 1050 : 980,
          friction: 0.025,
        },
        rotation: `+=${spin}`,
        opacity: 0,
        ease: 'power1.in',
        delay: (idx % 4) * 0.02,
      })
    }
  }, containerRef.value)
}

watch(
  () => props.burstKey,
  async (val) => {
    if (val > 0) {
      await nextTick()
      triggerBurst()
    }
  }
)

onUnmounted(() => {
  if (ctx) {
    ctx.revert()
    ctx = null
  }
})
</script>

<template>
  <div
    ref="containerRef"
    class="pointer-events-none fixed inset-0 z-60 overflow-hidden"
    aria-hidden="true"
  >
    <span
      v-for="(item, idx) in burstMode === 'coins' ? COIN_PARTICLES : FOOD_PARTICLES"
      :key="`${burstMode}-${idx}`"
      :ref="(el) => setParticleRef(el, idx)"
      class="absolute left-0 top-0 opacity-0 border"
      :class="{
        'rounded-xs border-[var(--border-hardware)]': item.shape === 'square',
        'rounded-full border-[var(--border-hardware)]': item.shape === 'circle' || item.shape === 'pill' || item.shape === 'strip',
        'rounded-full border-2 border-[var(--wood-dark)] shadow-[inset_0_0_0_2px_var(--wood-light)]': item.shape === 'coin',
      }"
      :style="{
        width:
          item.shape === 'pill'
            ? `${item.size * 1.45}px`
            : item.shape === 'strip'
              ? `${item.size * 1.3}px`
              : `${item.size}px`,
        height:
          item.shape === 'strip'
            ? `${Math.max(4, Math.round(item.size * 0.42))}px`
            : `${item.size}px`,
        backgroundColor: `var(${item.colorVar})`,
      }"
    ></span>
  </div>
</template>
