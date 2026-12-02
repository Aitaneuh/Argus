<script setup lang="ts">
// Switches between the light and the dark theme, and remembers the choice.
// public/theme.js sets the first theme before the page paints.
import { ref } from 'vue'

const dark = ref(document.documentElement.dataset.theme === 'dark')

function toggle() {
  dark.value = !dark.value
  const theme = dark.value ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark.value ? '#0e1013' : '#fbfaf7')
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // Storage blocked: the choice lasts until the page is closed
  }
}
</script>

<template>
  <button
    type="button"
    class="flex h-11 w-11 cursor-pointer items-center justify-center text-fg-soft transition-colors hover:text-fg"
    :aria-label="dark ? 'Switch to light theme' : 'Switch to dark theme'"
    :title="dark ? 'Light theme' : 'Dark theme'"
    @click="toggle"
  >
    <!-- Sun in dark mode (go light), moon in light mode (go dark) -->
    <svg v-if="dark" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
    <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
    </svg>
  </button>
</template>
