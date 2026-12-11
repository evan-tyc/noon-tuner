<script setup>
import { nextTick, onUnmounted, ref, watch } from 'vue'
import { gsap } from '../utils/gsapSetup.js'

const props = defineProps({
  burstKey: {
    type: Number,
    default: 0,
  },
})

const containerRef = ref(null)
const particleRefs = ref([])

const PARTICLES = [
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

let ctx = null

function setParticleRef(el, idx) {
  if (el) {
    particleRefs.value[idx] = el
  }
}

function triggerBurst() {
  if (!containerRef.value || particleRefs.value.length === 0) return

  if (ctx) {
    ctx.revert()
  }

  ctx = gsap.context(() => {
    const startX = window.innerWidth * 0.5
    const startY = window.innerHeight * 0.42

    particleRefs.value.forEach((el, idx) => {
      if (!el) return
      const angle = gsap.utils.random(-145, -35)
      const velocity = gsap.utils.random(280, 560)
      const spin = gsap.utils.random(-360, 360)

      gsap.set(el, {
        x: startX + gsap.utils.random(-28, 28),
        y: startY + gsap.utils.random(-12, 12),
        scale: gsap.utils.random(0.8, 1.25),
        rotation: gsap.utils.random(0, 180),
        opacity: 1,
      })

      gsap.to(el, {
        duration: 1.05,
        physics2D: {
          velocity,
          angle,
          gravity: 980,
          friction: 0.03,
        },
        rotation: `+=${spin}`,
        opacity: 0,
        ease: 'power1.in',
        delay: (idx % 4) * 0.025,
      })
    })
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
      v-for="(item, idx) in PARTICLES"
      :key="idx"
      :ref="(el) => setParticleRef(el, idx)"
      class="absolute left-0 top-0 opacity-0 border border-[var(--border-hardware)]"
      :class="{
        'rounded-xs': item.shape === 'square',
        'rounded-full': item.shape === 'circle' || item.shape === 'pill',
        'rounded-full': item.shape === 'strip',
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
