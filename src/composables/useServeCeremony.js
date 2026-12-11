import { onUnmounted, ref } from 'vue'
import { gsap } from '../utils/gsapSetup.js'

/**
 * 封裝出餐瞬間的機殼物理震動與暖色充能閃光演出，避免儀式細節污染 App.vue
 */
export function useServeCeremony({ chassisRef, flashRef }) {
  const isServing = ref(false)
  let ctx = null

  function runServeCeremony(onComplete) {
    if (isServing.value) return
    isServing.value = true

    if (ctx) {
      ctx.revert()
    }

    ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          isServing.value = false
          if (typeof onComplete === 'function') {
            onComplete()
          }
        },
      })

      if (chassisRef?.value) {
        tl.to(chassisRef.value, {
          x: 5,
          y: -2,
          duration: 0.45,
          ease: 'machineShake',
          clearProps: 'x,y',
        })
      }

      if (flashRef?.value) {
        tl.fromTo(
          flashRef.value,
          { opacity: 0 },
          { opacity: 0.28, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out' },
          0.28
        )
      }
    })
  }

  onUnmounted(() => {
    if (ctx) {
      ctx.revert()
      ctx = null
    }
  })

  return {
    isServing,
    runServeCeremony,
  }
}
