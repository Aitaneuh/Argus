<script setup lang="ts">
import ArgusLogo from './ArgusLogo.vue'
import { DELTA_URL, RELEASES_URL, REPO_URL } from '@/config'
</script>

<template>
  <footer class="bg-night text-slate-300">
    <div class="mx-auto grid max-w-6xl 2xl:max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
      <div>
        <RouterLink to="/" class="flex items-center gap-2.5 text-white">
          <ArgusLogo :size="28" />
          <span class="text-lg font-semibold">Argus</span>
        </RouterLink>
        <p class="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
          An open source UCI chess engine written in C++17. Free software under the MIT license.
        </p>
      </div>
      <div>
        <h2 class="text-xs font-semibold uppercase tracking-wider text-slate-500">Engine</h2>
        <ul class="mt-4 space-y-2 text-sm">
          <li><RouterLink to="/download" class="hover:text-white">Download</RouterLink></li>
          <li><RouterLink to="/versions" class="hover:text-white">Versions</RouterLink></li>
          <li><RouterLink to="/engine" class="hover:text-white">How it works</RouterLink></li>
        </ul>
      </div>
      <div>
        <h2 class="text-xs font-semibold uppercase tracking-wider text-slate-500">Play</h2>
        <ul class="mt-4 space-y-2 text-sm">
          <li><RouterLink to="/play" class="hover:text-white">Play in your browser</RouterLink></li>
          <li><a :href="DELTA_URL" class="hover:text-white">Delta analyzer</a></li>
        </ul>
      </div>
      <div>
        <h2 class="text-xs font-semibold uppercase tracking-wider text-slate-500">Project</h2>
        <ul class="mt-4 space-y-2 text-sm">
          <li><a :href="REPO_URL" target="_blank" rel="noopener noreferrer" class="hover:text-white">Source code</a></li>
          <li><a :href="RELEASES_URL" target="_blank" rel="noopener noreferrer" class="hover:text-white">Releases</a></li>
          <li><RouterLink to="/about" class="hover:text-white">About</RouterLink></li>
        </ul>
      </div>
    </div>
    <div class="border-t border-white/10">
      <p class="mx-auto max-w-6xl 2xl:max-w-7xl px-4 py-5 text-xs text-slate-500 sm:px-6">
        Argus by Aitaneuh · MIT license · Opening book GM 2001, tablebases Syzygy.
      </p>
    </div>
  </footer>
</template>
