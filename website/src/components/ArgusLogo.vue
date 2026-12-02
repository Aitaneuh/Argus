<script setup lang="ts">
// An eye, for Argus Panoptes, the hundred-eyed giant who never slept. The iris is a small board.
defineProps<{ size?: number }>()
</script>

<template>
  <svg
    :width="size ?? 32"
    :height="size ?? 32"
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M4 32C11 19 21 13 32 13s21 6 28 19c-7 13-17 19-28 19S11 45 4 32Z"
      stroke="currentColor"
      stroke-width="4"
      stroke-linejoin="round"
    />
    <circle cx="32" cy="32" r="12" fill="#a16207" />
    <path d="M24 24h8v8h-8zM32 32h8v8h-8z" fill="#fef3c7" />
    <circle cx="32" cy="32" r="12" stroke="currentColor" stroke-width="2.5" />
  </svg>
</template>
