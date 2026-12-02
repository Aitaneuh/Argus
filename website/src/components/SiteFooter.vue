<script setup lang="ts">
import { DELTA_URL, RELEASES_URL, REPO_URL } from '@/config'
import { LATEST, formatDate } from '@/data/versions'
</script>

<template>
  <footer class="mt-24 border-t border-line">
    <div
      class="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:items-baseline sm:justify-between sm:px-6"
    >
      <p>
        Argus {{ LATEST.tag }}<template v-if="LATEST.release">, {{ formatDate(LATEST.release.publishedAt) }}</template>.
        By Aitaneuh, MIT license.
      </p>
      <ul class="flex flex-wrap gap-x-5 gap-y-1">
        <li><a :href="REPO_URL" target="_blank" rel="noopener noreferrer" class="hover:text-fg">Source</a></li>
        <li><a :href="RELEASES_URL" target="_blank" rel="noopener noreferrer" class="hover:text-fg">Releases</a></li>
        <li><a :href="DELTA_URL" class="hover:text-fg">Delta</a></li>
        <li><RouterLink to="/about#cite" class="hover:text-fg">Cite</RouterLink></li>
      </ul>
    </div>
  </footer>
</template>
