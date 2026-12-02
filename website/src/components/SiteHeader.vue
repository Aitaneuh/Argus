<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ArgusLogo from './ArgusLogo.vue'
import GitHubIcon from './GitHubIcon.vue'
import { REPO_URL } from '@/config'
import { LATEST } from '@/data/versions'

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
  <header class="sticky top-0 z-40 border-b border-line/80 bg-bg/75 backdrop-blur-xl">
    <nav class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6" aria-label="Main">
      <div class="flex items-center gap-3">
        <RouterLink to="/" class="flex items-center gap-2.5 text-fg">
          <ArgusLogo :size="30" />
          <span class="text-lg font-semibold tracking-tight">Argus</span>
        </RouterLink>
        <RouterLink
          to="/versions"
          class="hidden rounded-full border border-line-strong px-2 py-0.5 font-mono text-xs text-fg-soft transition-colors hover:border-accent/60 hover:text-fg sm:inline-block"
        >
          {{ LATEST.tag }}
        </RouterLink>
      </div>

      <ul class="hidden items-center gap-1 md:flex">
        <li v-for="link in LINKS" :key="link.to">
          <RouterLink
            :to="link.to"
            class="rounded-md px-3 py-2 text-sm font-medium text-fg-soft transition-colors hover:text-fg"
            active-class="!text-fg bg-surface-2"
          >
            {{ link.label }}
          </RouterLink>
        </li>
      </ul>

      <div class="hidden items-center gap-2 md:flex">
        <a :href="REPO_URL" target="_blank" rel="noopener noreferrer" class="btn btn-ghost !min-h-9 !px-3 !py-1.5 text-sm">
          <GitHubIcon :size="16" />
          GitHub
        </a>
      </div>

      <button
        type="button"
        class="-mr-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-md text-fg md:hidden"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        aria-label="Menu"
        @click="open = !open"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path v-if="!open" d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
          <path v-else d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
        </svg>
      </button>
    </nav>

    <ul v-if="open" id="mobile-menu" class="border-t border-line bg-bg px-4 py-3 md:hidden">
      <li v-for="link in LINKS" :key="link.to">
        <RouterLink
          :to="link.to"
          class="flex min-h-11 items-center rounded-md px-3 font-medium text-fg-soft"
          active-class="bg-surface-2 !text-fg"
        >
          {{ link.label }}
        </RouterLink>
      </li>
      <li>
        <a :href="REPO_URL" target="_blank" rel="noopener noreferrer" class="flex min-h-11 items-center gap-2 rounded-md px-3 font-medium text-fg-soft">
          <GitHubIcon :size="16" /> GitHub
        </a>
      </li>
    </ul>
  </header>
</template>
