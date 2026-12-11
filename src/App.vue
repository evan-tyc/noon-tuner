<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'

const ledRef = ref(null)
let pulseTween = null

onMounted(() => {
  if (ledRef.value) {
    pulseTween = gsap.to(ledRef.value, {
      opacity: 0.35,
      scale: 0.9,
      duration: 1.1,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  }
})

onUnmounted(() => {
  if (pulseTween) {
    pulseTween.kill()
    pulseTween = null
  }
})
</script>

<template>
  <main class="min-h-screen flex items-center justify-center p-6 bg-[var(--lab-chassis)]">
    <section
      class="w-full max-w-xl rounded-xl border-2 border-[var(--lab-brass)] bg-[var(--lab-panel)] p-8 shadow-2xl"
    >
      <div class="flex items-center justify-between border-b border-[var(--lab-brass)]/40 pb-4">
        <div>
          <p class="font-mono-tech text-xs tracking-widest text-[var(--lab-brass-bright)] uppercase">
            MNL-01 // STANDBY CONSOLE
          </p>
          <h1 class="font-display mt-1 text-2xl font-bold tracking-wide text-[#f2f0e6]">
            瘋狂營養化學室
          </h1>
        </div>
        <div class="flex items-center gap-2 rounded-full border border-[var(--lab-brass)]/50 px-3 py-1.5 bg-black/30">
          <span
            ref="ledRef"
            class="inline-block h-3 w-3 rounded-full bg-[var(--lab-phosphor)] shadow-[0_0_10px_var(--lab-phosphor)]"
          ></span>
          <span class="font-mono-tech text-xs text-[var(--lab-phosphor)]">POWER ON</span>
        </div>
      </div>

      <div class="mt-6 space-y-3 text-sm leading-relaxed text-[#cfd6c9]">
        <p>核心反應爐已接通電源，示波器與黃銅控制模組待命裝配中。</p>
        <p class="font-mono-tech text-xs text-[var(--lab-amber)]">
          STATUS: CHASSIS INITIALIZED / AWAITING ANALOG MODULES
        </p>
      </div>
    </section>
  </main>
</template>
