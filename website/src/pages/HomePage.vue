<script setup lang="ts">
import { computed } from 'vue'
import DeltaResults from '@/components/DeltaResults.vue'
import EngineConsole from '@/components/EngineConsole.vue'
import StrengthChart from '@/components/StrengthChart.vue'
import { useDeltaStats } from '@/composables/useDeltaStats'
import { playUrl } from '@/config'
import { SEARCH_LINES } from '@/data/search'
import { LATEST, VERSIONS, engineAsset, formatDate, formatSize } from '@/data/versions'

const latestFile = engineAsset(LATEST)
const deepest = SEARCH_LINES[SEARCH_LINES.length - 1]!
const { totalGames, loaded, failed } = useDeltaStats()

const METRICS = computed(() => [
  { value: `~${LATEST.sts!.elo}`, label: 'Elo estimate on the Strategic Test Suite' },
  { value: String(deepest.depth), label: 'plies deep in under a second' },
  { value: `${(deepest.nps / 1e6).toFixed(1)}M`, label: 'positions searched per second' },
  {
    value: loaded.value && !failed.value ? totalGames.value.toLocaleString('en-US') : String(VERSIONS.length),
    label: loaded.value && !failed.value ? 'games played against it on Delta' : 'versions, each one playable',
  },
])

const FEATURES = [
  {
    id: 'search',
    title: 'Deep, selective search',
    text: 'Alpha-beta with iterative deepening, principal variation search, null move pruning, late move reductions and aspiration windows.',
    icon: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm10 17-4.35-4.35',
  },
  {
    id: 'evaluation',
    title: 'Hand-written evaluation',
    text: 'Tapered piece-square tables, pawn structure, mobility and king safety. No neural network: every term is readable.',
    icon: 'M3 20h18M6 16V9m6 7V4m6 12v-5',
  },
  {
    id: 'knowledge',
    title: 'Opening book and tablebases',
    text: 'The first moves come from a grandmaster book, the last ones from Syzygy tablebases for perfect endgames.',
    icon: 'M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2V5Zm0 14a2 2 0 0 1 2-2h12',
  },
  {
    id: 'uci',
    title: 'Speaks UCI',
    text: 'Plugs into CuteChess, Arena or any chess GUI, manages its own clock, and runs in the browser through WebAssembly.',
    icon: 'm8 9-4 3 4 3m8-6 4 3-4 3M14 5l-4 14',
  },
]

// The biggest jumps between rated versions
const RATED = VERSIONS.filter((version) => version.sts)
const JUMPS = RATED.slice(0, -1).map((version, index) => ({
  tag: version.tag,
  title: version.title,
  gain: version.sts!.elo - RATED[index + 1]!.sts!.elo,
}))
</script>

<template>
  <!-- Hero -->
  <section class="relative overflow-hidden border-b border-line">
    <div class="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
    <div class="glow pointer-events-none absolute -top-32 left-1/4 h-[28rem] w-[44rem]" aria-hidden="true" />
    <div
      class="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-14 pb-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-14 lg:pt-20 lg:pb-24"
    >
      <div>
        <RouterLink
          to="/versions"
          class="group inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/80 py-1 pr-3 pl-1 text-sm transition-colors hover:border-accent/50"
        >
          <span class="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-xs font-semibold text-accent">
            {{ LATEST.tag }}
          </span>
          <span class="text-fg-soft">{{ LATEST.title }}</span>
          <span class="text-muted transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
        </RouterLink>

        <h1 class="mt-6 text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-6xl">
          The chess engine that <span class="text-gradient">never stops looking.</span>
        </h1>
        <p class="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-fg-soft">
          Argus is an open source UCI engine written from scratch in C++17. Download it for your
          chess GUI, read how every part works, or play each version right in your browser.
        </p>

        <div class="mt-9 flex flex-wrap gap-3">
          <RouterLink to="/download" class="btn btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path d="M12 3v12m0 0 5-5m-5 5-5-5M4 19h16" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            Download {{ LATEST.tag }}
          </RouterLink>
          <a :href="playUrl()" class="btn btn-ghost">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
            </svg>
            Play in your browser
          </a>
        </div>

        <dl
          v-if="latestFile && LATEST.release"
          class="mt-8 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-muted"
        >
          <div class="flex gap-1.5"><dt class="sr-only">Language</dt><dd>C++17</dd></div>
          <div class="flex gap-1.5"><dt class="sr-only">Protocol</dt><dd>UCI</dd></div>
          <div class="flex gap-1.5"><dt class="sr-only">License</dt><dd>MIT</dd></div>
          <div class="flex gap-1.5"><dt class="sr-only">Download</dt><dd>Windows x64 · {{ formatSize(latestFile.size) }}</dd></div>
          <div class="flex gap-1.5"><dt class="sr-only">Released</dt><dd>{{ formatDate(LATEST.release.publishedAt) }}</dd></div>
        </dl>
      </div>

      <div class="relative">
        <EngineConsole />
        <p class="mt-3 text-center font-mono text-xs text-muted">
          A real one-second search by Argus {{ LATEST.tag }}, replayed.
        </p>
      </div>
    </div>
  </section>

  <!-- Numbers -->
  <section class="border-b border-line" aria-label="Argus in numbers">
    <dl class="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-line lg:grid-cols-4">
      <div
        v-for="metric in METRICS"
        :key="metric.label"
        class="flex flex-col gap-1 bg-bg px-4 py-8 sm:px-6 lg:py-10"
      >
        <dt class="text-sm leading-snug text-muted">{{ metric.label }}</dt>
        <dd class="order-first font-mono text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          {{ metric.value }}
        </dd>
      </div>
    </dl>
  </section>

  <!-- Inside the engine -->
  <section class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
    <div class="flex flex-wrap items-end justify-between gap-6">
      <div class="max-w-2xl">
        <p class="eyebrow">Inside the engine</p>
        <h2 class="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          A classical engine, built one idea at a time
        </h2>
      </div>
      <RouterLink to="/engine" class="link">How it works →</RouterLink>
    </div>
    <ul class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <li v-for="feature in FEATURES" :key="feature.id">
        <RouterLink :to="`/engine#${feature.id}`" class="card group flex h-full flex-col p-6">
          <span class="flex h-11 w-11 items-center justify-center rounded-xl border border-line-strong bg-surface-2 text-accent">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path :d="feature.icon" />
            </svg>
          </span>
          <h3 class="mt-5 text-lg font-semibold">{{ feature.title }}</h3>
          <p class="mt-2 flex-1 text-sm leading-relaxed text-fg-soft">{{ feature.text }}</p>
          <span class="mt-5 font-mono text-xs text-muted transition-colors group-hover:text-accent">
            Read more →
          </span>
        </RouterLink>
      </li>
    </ul>
  </section>

  <!-- Strength over time -->
  <section class="border-y border-line bg-surface/40">
    <div class="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:py-28">
      <div>
        <p class="eyebrow">Progress</p>
        <h2 class="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Every version measured
        </h2>
        <p class="mt-4 leading-relaxed text-fg-soft">
          Each release is rated on the Strategic Test Suite and run side by side with the one
          before, so every gain is a real one.
        </p>
        <ul class="mt-8 space-y-3">
          <li
            v-for="jump in JUMPS"
            :key="jump.tag"
            class="flex items-center justify-between gap-4 rounded-xl border border-line bg-surface px-4 py-3"
          >
            <span>
              <span class="font-mono font-semibold">{{ jump.tag }}</span>
              <span class="ml-2 text-sm text-fg-soft">{{ jump.title }}</span>
            </span>
            <span class="font-mono text-sm font-semibold text-accent">+{{ jump.gain }}</span>
          </li>
        </ul>
        <RouterLink to="/versions" class="link mt-6 inline-block">All versions →</RouterLink>
      </div>
      <figure class="card p-5 sm:p-8">
        <figcaption class="flex flex-wrap items-baseline justify-between gap-2">
          <span class="font-semibold">Estimated Elo by version</span>
          <span class="font-mono text-xs text-muted">STS · native engine · ±150</span>
        </figcaption>
        <div class="mt-6">
          <StrengthChart />
        </div>
      </figure>
    </div>
  </section>

  <!-- Against people -->
  <section class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
    <div class="flex flex-wrap items-end justify-between gap-6">
      <div class="max-w-2xl">
        <p class="eyebrow">Live from Delta</p>
        <h2 class="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">Against real people</h2>
        <p class="mt-4 leading-relaxed text-fg-soft">
          Every game finished against Argus on Delta is counted, anonymously. This is how the latest
          versions are doing.
        </p>
      </div>
      <RouterLink to="/play" class="link">All results →</RouterLink>
    </div>
    <div class="mt-10">
      <DeltaResults :limit="4" />
    </div>
  </section>

  <!-- Last call -->
  <section class="px-4 pb-20 sm:px-6 lg:pb-28">
    <div class="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-line bg-surface">
      <div class="bg-grid pointer-events-none absolute inset-0 [mask-image:none] opacity-60" aria-hidden="true" />
      <div class="glow pointer-events-none absolute -right-20 -bottom-40 h-96 w-[36rem]" aria-hidden="true" />
      <div class="relative flex flex-col items-start justify-between gap-8 p-8 sm:p-12 md:flex-row md:items-center">
        <div>
          <h2 class="text-3xl font-bold tracking-tight sm:text-4xl">Think you can beat it?</h2>
          <p class="mt-3 max-w-xl text-lg text-fg-soft">
            Start against the version that plays random moves and work your way up to
            {{ LATEST.tag }}. No account, nothing to install.
          </p>
        </div>
        <a :href="playUrl()" class="btn btn-primary shrink-0">Play Argus</a>
      </div>
    </div>
  </section>
</template>
