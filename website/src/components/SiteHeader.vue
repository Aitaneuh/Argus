<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ArgusLogo from './ArgusLogo.vue'
import ThemeToggle from './ThemeToggle.vue'
import { REPO_URL } from '@/config'
import { LATEST } from '@/data/versions'

const LINKS = [
  { to: '/engine', label: 'Method' },
  { to: '/versions', label: 'Versions' },
  { to: '/play', label: 'Play' },
  { to: '/download', label: 'Download' },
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
  <header class="sticky top-0 z-40 border-b border-line bg-bg">
    <nav
      class="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6"
      aria-label="Main"
    >
      <RouterLink to="/" class="flex items-center gap-2 text-fg">
        <ArgusLogo :size="24" />
        <span class="font-serif text-lg font-semibold">Argus</span>
        <span class="hidden font-mono text-xs text-muted sm:inline">{{
          LATEST.tag
        }}</span>
      </RouterLink>

      <div class="flex items-center gap-4">
        <ul class="hidden items-center gap-6 md:flex">
          <li v-for="link in LINKS" :key="link.to">
            <RouterLink
              :to="link.to"
              class="border-b border-transparent py-1 text-sm text-fg-soft transition-colors hover:text-fg"
              active-class="!border-fg !text-fg"
            >
              {{ link.label }}
            </RouterLink>
          </li>
          <li>
            <a
              :href="REPO_URL"
              target="_blank"
              rel="noopener noreferrer"
              class="py-1 font-mono text-xs text-fg-soft transition-colors hover:text-fg"
              >source ↗</a
            >
          </li>
        </ul>

        <ThemeToggle class="md:-mr-3" />

        <button
          type="button"
          class="-mr-2 flex h-11 w-11 cursor-pointer items-center justify-center text-fg md:hidden"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          aria-label="Menu"
          @click="open = !open"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            aria-hidden="true"
          >
            <path v-if="!open" d="M4 7h16M4 12h16M4 17h16" />
            <path v-else d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </nav>

    <ul
      v-if="open"
      id="mobile-menu"
      class="border-t border-line bg-bg px-4 py-2 md:hidden"
    >
      <li v-for="link in LINKS" :key="link.to">
        <RouterLink
          :to="link.to"
          class="flex min-h-11 items-center text-fg-soft"
          active-class="!text-fg font-semibold"
        >
          {{ link.label }}
        </RouterLink>
      </li>
      <li>
        <a
          :href="REPO_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="flex min-h-11 items-center text-fg-soft"
        >
          Source code ↗
        </a>
      </li>
    </ul>
  </header>
</template>
