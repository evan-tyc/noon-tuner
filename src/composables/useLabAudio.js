import { ref } from 'vue'

/**
 * 午食調頻機（NOON-TUNER）機械音效合成模組（Web Audio API）
 * 僅於使用者實際互動後才建立或喚醒 AudioContext，無需任何外部音檔
 */
export function useLabAudio() {
  const isMuted = ref(false)
  let audioCtx = null

  function ensureContext() {
    if (isMuted.value) return null
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext
        if (!AudioContextClass) return null
        audioCtx = new AudioContextClass()
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {})
      }
      return audioCtx
    } catch {
      return null
    }
  }

  function toggleMute() {
    isMuted.value = !isMuted.value
    if (!isMuted.value) {
      ensureContext()
    }
  }

  function playKnobClick() {
    const ctx = ensureContext()
    if (!ctx) return

    try {
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'triangle'
      osc.frequency.setValueAtTime(920, now)
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.018)

      gain.gain.setValueAtTime(0.08, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.018)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + 0.02)
    } catch {
      // 忽略受限環境之音效播放錯誤
    }
  }

  function playCrystallizeSound() {
    const ctx = ensureContext()
    if (!ctx) return

    try {
      const now = ctx.currentTime

      // 1. 加壓升頻聲（0.00s - 0.45s）
      const chargeOsc = ctx.createOscillator()
      const chargeGain = ctx.createGain()
      chargeOsc.type = 'sawtooth'
      chargeOsc.frequency.setValueAtTime(110, now)
      chargeOsc.frequency.exponentialRampToValueAtTime(420, now + 0.44)

      const chargeFilter = ctx.createBiquadFilter()
      chargeFilter.type = 'lowpass'
      chargeFilter.frequency.setValueAtTime(600, now)
      chargeFilter.frequency.linearRampToValueAtTime(1800, now + 0.44)

      chargeGain.gain.setValueAtTime(0.001, now)
      chargeGain.gain.linearRampToValueAtTime(0.07, now + 0.12)
      chargeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.45)

      chargeOsc.connect(chargeFilter)
      chargeFilter.connect(chargeGain)
      chargeGain.connect(ctx.destination)
      chargeOsc.start(now)
      chargeOsc.stop(now + 0.46)

      // 2. 蒸氣釋放白噪音（0.38s - 0.93s）
      const bufferSize = Math.floor(ctx.sampleRate * 0.55)
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
      const data = noiseBuffer.getChannelData(0)
      for (let i = 0; i < bufferSize; i += 1) {
        data[i] = Math.random() * 2 - 1
      }

      const noise = ctx.createBufferSource()
      noise.buffer = noiseBuffer

      const bandpass = ctx.createBiquadFilter()
      bandpass.type = 'bandpass'
      bandpass.frequency.setValueAtTime(1800, now + 0.38)
      bandpass.frequency.exponentialRampToValueAtTime(750, now + 0.93)
      bandpass.Q.value = 1.6

      const noiseGain = ctx.createGain()
      noiseGain.gain.setValueAtTime(0.001, now + 0.38)
      noiseGain.gain.linearRampToValueAtTime(0.11, now + 0.44)
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.93)

      noise.connect(bandpass)
      bandpass.connect(noiseGain)
      noiseGain.connect(ctx.destination)
      noise.start(now + 0.38)
      noise.stop(now + 0.94)

      // 3. 結晶完成雙音提示（0.74s 起）
      const notes = [587.33, 880]
      notes.forEach((freq, idx) => {
        const chimeOsc = ctx.createOscillator()
        const chimeGain = ctx.createGain()
        const startAt = now + 0.74 + idx * 0.11

        chimeOsc.type = 'sine'
        chimeOsc.frequency.setValueAtTime(freq, startAt)

        chimeGain.gain.setValueAtTime(0.001, startAt)
        chimeGain.gain.linearRampToValueAtTime(0.09, startAt + 0.015)
        chimeGain.gain.exponentialRampToValueAtTime(0.001, startAt + 0.28)

        chimeOsc.connect(chimeGain)
        chimeGain.connect(ctx.destination)
        chimeOsc.start(startAt)
        chimeOsc.stop(startAt + 0.3)
      })
    } catch {
      // 忽略受限環境之音效播放錯誤
    }
  }

  function playBrokeBeep() {
    const ctx = ensureContext()
    if (!ctx) return

    try {
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(660, now)
      osc.frequency.linearRampToValueAtTime(520, now + 0.22)

      gain.gain.setValueAtTime(0.001, now)
      gain.gain.linearRampToValueAtTime(0.06, now + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.25)
    } catch {
      // 忽略受限環境之音效播放錯誤
    }
  }

  function playPaydayChime() {
    const ctx = ensureContext()
    if (!ctx) return

    try {
      const now = ctx.currentTime
      const notes = [1318.51, 1760]
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        const startAt = now + idx * 0.085

        osc.type = 'triangle'
        osc.frequency.setValueAtTime(freq, startAt)

        gain.gain.setValueAtTime(0.001, startAt)
        gain.gain.linearRampToValueAtTime(0.075, startAt + 0.015)
        gain.gain.exponentialRampToValueAtTime(0.001, startAt + 0.25)

        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(startAt)
        osc.stop(startAt + 0.26)
      })
    } catch {
      // 忽略受限環境之音效播放錯誤
    }
  }

  return {
    isMuted,
    toggleMute,
    playKnobClick,
    playCrystallizeSound,
    playBrokeBeep,
    playPaydayChime,
  }
}
