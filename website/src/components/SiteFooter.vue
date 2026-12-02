<script setup lang="ts">
import ArgusLogo from './ArgusLogo.vue'
import { DELTA_URL, RELEASES_URL, REPO_URL, playUrl } from '@/config'

const COLUMNS = [
  {
    title: 'Engine',
    links: [
      { label: 'Download', to: '/download' },
      { label: 'Versions', to: '/versions' },
      { label: 'How it works', to: '/engine' },
    ],
  },
  {
    title: 'Play',
    links: [
      { label: 'Play in your browser', href: playUrl() },
      { label: 'Results on Delta', to: '/play' },
      { label: 'Delta analyzer', href: DELTA_URL },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'Source code', href: REPO_URL, external: true },
      { label: 'Releases', href: RELEASES_URL, external: true },
      { label: 'About', to: '/about' },
    ],
  },
]
</script>

<template>
  <footer class="border-t border-line bg-surface/40">
    <div class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
      <div>
        <RouterLink to="/" class="flex items-center gap-2.5 text-fg">
          <ArgusLogo :size="28" />
          <span class="text-lg font-semibold">Argus</span>
        </RouterLink>
        <p class="mt-4 max-w-xs text-sm leading-relaxed text-muted">
          An open source UCI chess engine written from scratch in C++17. Free software under the MIT
          license.
        </p>
      </div>
      <div v-for="column in COLUMNS" :key="column.title">
        <h2 class="font-mono text-xs tracking-wider text-muted uppercase">{{ column.title }}</h2>
        <ul class="mt-4 space-y-1">
          <li v-for="link in column.links" :key="link.label">
            <RouterLink v-if="link.to" :to="link.to" class="inline-block py-1 text-sm text-fg-soft transition-colors hover:text-fg">
              {{ link.label }}
            </RouterLink>
            <a
              v-else
              :href="link.href"
              :target="'external' in link ? '_blank' : undefined"
              :rel="'external' in link ? 'noopener noreferrer' : undefined"
              class="inline-block py-1 text-sm text-fg-soft transition-colors hover:text-fg"
              >{{ link.label }}</a
            >
          </li>
        </ul>
      </div>
    </div>
    <div class="border-t border-line">
      <p class="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-4 py-5 font-mono text-xs text-muted sm:px-6">
        <span>© Aitaneuh · MIT license</span>
        <span>Opening book GM 2001 · Tablebases Syzygy</span>
      </p>
    </div>
  </footer>
</template>
