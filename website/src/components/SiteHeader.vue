<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ArgusLogo from './ArgusLogo.vue'
import { REPO_URL } from '@/config'

const LINKS = [
  { to: '/download', label: 'Download' },
  { to: '/play', label: 'Play' },
  { to: '/versions', label: 'Versions' },
  { to: '/engine', label: 'How it works' },
  { to: '/about', label: 'About' },
]

const open = ref(false)
const route = useRoute()
watch(
  () => route.fullPath,
  () => (open.value = false),
)
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
    <nav class="mx-auto flex h-16 max-w-6xl 2xl:max-w-7xl items-center justify-between px-4 sm:px-6" aria-label="Main">
      <RouterLink to="/" class="flex items-center gap-2.5 text-ink">
        <ArgusLogo :size="30" />
        <span class="text-lg font-semibold tracking-tight">Argus</span>
      </RouterLink>

      <ul class="hidden items-center gap-1 md:flex">
        <li v-for="link in LINKS" :key="link.to">
          <RouterLink
            :to="link.to"
            class="rounded-md px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-gold-soft hover:text-ink"
            active-class="!text-ink bg-gold-soft"
          >
            {{ link.label }}
          </RouterLink>
        </li>
        <li>
          <a
            :href="REPO_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="ml-2 inline-flex items-center gap-2 rounded-md bg-ink px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-night-soft"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
              />
            </svg>
            GitHub
          </a>
        </li>
      </ul>

      <button
        type="button"
        class="rounded-md p-2 text-ink md:hidden"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        aria-label="Menu"
        @click="open = !open"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path v-if="!open" d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
          <path v-else d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
        </svg>
      </button>
    </nav>

    <ul v-if="open" id="mobile-menu" class="border-t border-line px-4 py-3 md:hidden">
      <li v-for="link in LINKS" :key="link.to">
        <RouterLink :to="link.to" class="block rounded-md px-3 py-2.5 font-medium text-ink-soft" active-class="bg-gold-soft !text-ink">
          {{ link.label }}
        </RouterLink>
      </li>
      <li>
        <a :href="REPO_URL" target="_blank" rel="noopener noreferrer" class="block rounded-md px-3 py-2.5 font-medium text-ink-soft">GitHub</a>
      </li>
    </ul>
  </header>
</template>
