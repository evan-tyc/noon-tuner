<script setup>
defineProps({
  moodKey: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <!-- 輕食沙拉碗 -->
  <svg
    v-if="moodKey === 'healthy'"
    viewBox="0 0 180 130"
    class="h-full w-full"
    aria-hidden="true"
  >
    <circle cx="105" cy="64" r="46" fill="var(--accent-fresh)" fill-opacity="0.88" />
    <path
      d="M38 68 C38 104, 142 104, 142 68 Z"
      fill="var(--ink-on-dark)"
      stroke="var(--surface-display)"
      stroke-width="4"
    />
    <ellipse
      cx="90"
      cy="68"
      rx="52"
      ry="13"
      fill="var(--surface-chassis)"
      stroke="var(--surface-display)"
      stroke-width="3.5"
    />
    <circle
      cx="74"
      cy="57"
      r="14"
      fill="var(--accent-warm)"
      stroke="var(--surface-display)"
      stroke-width="3"
    />
    <circle
      cx="105"
      cy="54"
      r="13"
      fill="var(--accent-primary)"
      stroke="var(--surface-display)"
      stroke-width="3"
    />
    <path
      d="M55 64 Q72 44 92 64 T126 62"
      fill="none"
      stroke="var(--surface-display)"
      stroke-width="3.5"
      stroke-linecap="round"
    />
  </svg>

  <!-- 暖呼呼拉麵碗 -->
  <svg
    v-else-if="moodKey === 'ramen'"
    viewBox="0 0 180 130"
    class="h-full w-full"
    aria-hidden="true"
  >
    <circle cx="72" cy="58" r="42" fill="var(--accent-primary)" fill-opacity="0.92" />
    <path
      d="M36 64 C36 108, 144 108, 144 64 Z"
      fill="var(--surface-display)"
      stroke="var(--ink-on-dark)"
      stroke-width="3.5"
    />
    <ellipse
      cx="90"
      cy="64"
      rx="54"
      ry="14"
      fill="var(--ink-on-dark)"
      stroke="var(--surface-display)"
      stroke-width="3.5"
    />
    <circle
      cx="110"
      cy="62"
      r="10"
      fill="var(--accent-warm)"
      stroke="var(--surface-display)"
      stroke-width="2.5"
    />
    <path
      d="M54 62 Q72 52 90 62 T124 62"
      fill="none"
      stroke="var(--accent-primary)"
      stroke-width="3.5"
      stroke-linecap="round"
    />
    <line
      x1="115"
      y1="22"
      x2="154"
      y2="54"
      stroke="var(--ink-on-dark)"
      stroke-width="4.5"
      stroke-linecap="round"
    />
    <line
      x1="126"
      y1="16"
      x2="160"
      y2="46"
      stroke="var(--accent-warm)"
      stroke-width="4"
      stroke-linecap="round"
    />
  </svg>

  <!-- 爆卡厚切漢堡 -->
  <svg
    v-else-if="moodKey === 'burger'"
    viewBox="0 0 180 130"
    class="h-full w-full"
    aria-hidden="true"
  >
    <circle cx="108" cy="66" r="46" fill="var(--accent-primary)" fill-opacity="0.9" />
    <path
      d="M44 58 C44 26, 136 26, 136 58 Z"
      fill="var(--accent-warm)"
      stroke="var(--surface-display)"
      stroke-width="4"
    />
    <path
      d="M40 66 Q56 76 72 66 T104 66 T138 66"
      fill="none"
      stroke="var(--accent-fresh)"
      stroke-width="6"
      stroke-linecap="round"
    />
    <rect
      x="40"
      y="72"
      width="100"
      height="15"
      rx="7"
      fill="var(--wood-dark)"
      stroke="var(--surface-display)"
      stroke-width="3.5"
    />
    <path
      d="M44 89 L136 89 L130 105 C128 110, 52 110, 50 105 Z"
      fill="var(--accent-warm)"
      stroke="var(--surface-display)"
      stroke-width="4"
    />
    <path d="M72 72 L82 86 L92 72 Z" fill="var(--accent-warm)" />
  </svg>

  <!-- 經典台灣便當盒 -->
  <svg
    v-else
    viewBox="0 0 180 130"
    class="h-full w-full"
    aria-hidden="true"
  >
    <rect x="46" y="24" width="96" height="78" rx="14" fill="var(--accent-warm)" fill-opacity="0.9" />
    <rect
      x="34"
      y="34"
      width="112"
      height="72"
      rx="12"
      fill="var(--ink-on-dark)"
      stroke="var(--surface-display)"
      stroke-width="4"
    />
    <line x1="88" y1="36" x2="88" y2="104" stroke="var(--surface-display)" stroke-width="3" />
    <circle
      cx="62"
      cy="70"
      r="15"
      fill="var(--accent-primary)"
      stroke="var(--surface-display)"
      stroke-width="3"
    />
    <rect
      x="98"
      y="46"
      width="36"
      height="20"
      rx="5"
      fill="var(--accent-fresh)"
      stroke="var(--surface-display)"
      stroke-width="3"
    />
    <rect
      x="98"
      y="74"
      width="36"
      height="20"
      rx="5"
      fill="var(--wood-mid)"
      stroke="var(--surface-display)"
      stroke-width="3"
    />
  </svg>
</template>
