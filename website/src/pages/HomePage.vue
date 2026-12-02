<script setup lang="ts">
import DeltaResults from '@/components/DeltaResults.vue'
import StrengthChart from '@/components/StrengthChart.vue'
import { playUrl } from '@/config'
import { LATEST, engineAsset, formatDate, formatSize } from '@/data/versions'

const latestFile = engineAsset(LATEST)

const WAYS = [
  {
    title: 'Play in your browser',
    text: 'Every version runs right in the browser on Delta, compiled to WebAssembly. Pick a version, play, then analyze the game with Stockfish.',
    action: 'Play now',
    href: playUrl(),
    external: true,
  },
  {
    title: 'Use it in a chess GUI',
    text: 'Argus speaks UCI, so it plugs into CuteChess, Arena or any other chess interface. Download the Windows build and add it as an engine.',
    action: 'Download',
    to: '/download',
  },
  {
    title: 'Read the code',
    text: 'Written from scratch in C++17, one idea at a time. Every version is tagged, so you can follow how each technique made it stronger.',
    action: 'How it works',
    to: '/engine',
  },
]
</script>

<template>
  <!-- What Argus is -->
  <section class="bg-night text-white">
    <div
      class="mx-auto grid max-w-6xl 2xl:max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:py-24"
    >
      <div>
        <p class="text-sm font-medium uppercase tracking-[0.2em] text-gold-bright">
          Open source chess engine
        </p>
        <h1 class="mt-5 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
          Argus never stops looking.
        </h1>
        <p class="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
          A UCI chess engine written from scratch in C++17. It searches with alpha-beta and
          iterative deepening, judges positions with a hand-written evaluation, and is rated around
          {{ LATEST.sts?.elo }} on the Strategic Test Suite.
        </p>
        <div class="mt-9 flex flex-wrap items-center gap-3">
          <RouterLink
            to="/download"
            class="inline-flex items-center gap-2 rounded-lg bg-gold-bright px-6 py-3 font-semibold text-night transition-colors hover:bg-yellow-400"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path d="M12 3v12m0 0 5-5m-5 5-5-5M4 19h16" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            Download Argus {{ LATEST.tag }}
          </RouterLink>
          <a
            :href="playUrl()"
            class="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
          >
            Play in your browser
          </a>
        </div>
        <p v-if="latestFile && LATEST.release" class="mt-4 text-sm text-slate-400">
          Windows x64 · {{ formatSize(latestFile.size) }} · released
          {{ formatDate(LATEST.release.publishedAt) }} · MIT license
        </p>
      </div>

      <figure class="rounded-2xl border border-white/10 bg-night-soft/60 p-6">
        <figcaption class="flex items-baseline justify-between gap-4">
          <span class="font-semibold">Estimated strength by version</span>
          <RouterLink to="/versions" class="text-sm text-gold-bright hover:underline">
            All versions →
          </RouterLink>
        </figcaption>
        <div class="mt-6">
          <StrengthChart dark />
        </div>
        <p class="mt-4 text-xs leading-relaxed text-slate-400">
          Strategic Test Suite estimate on the native engine, about ±150. The first three versions
          are too weak for the test to rate.
        </p>
      </figure>
    </div>
  </section>

  <!-- Three ways in -->
  <section class="mx-auto max-w-6xl 2xl:max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
    <h2 class="text-3xl font-bold tracking-tight">Three ways to use Argus</h2>
    <ul class="mt-10 grid gap-6 md:grid-cols-3">
      <li v-for="way in WAYS" :key="way.title" class="flex flex-col rounded-2xl border border-line bg-card p-6">
        <h3 class="text-lg font-semibold">{{ way.title }}</h3>
        <p class="mt-3 flex-1 leading-relaxed text-ink-soft">{{ way.text }}</p>
        <a v-if="way.href" :href="way.href" class="mt-6 font-semibold text-gold hover:underline">
          {{ way.action }} →
        </a>
        <RouterLink v-else :to="way.to!" class="mt-6 font-semibold text-gold hover:underline">
          {{ way.action }} →
        </RouterLink>
      </li>
    </ul>
  </section>

  <!-- The latest version -->
  <section class="border-y border-line bg-card">
    <div class="mx-auto grid max-w-6xl 2xl:max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:py-20">
      <div>
        <p class="text-sm font-semibold uppercase tracking-wider text-gold">
          What's new in {{ LATEST.tag }}
        </p>
        <h2 class="mt-3 text-3xl font-bold tracking-tight">{{ LATEST.title }}</h2>
        <p class="mt-4 text-lg leading-relaxed text-ink-soft">{{ LATEST.summary }}</p>
        <div class="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
          <a
            v-if="LATEST.release"
            :href="LATEST.release.url"
            target="_blank"
            rel="noopener noreferrer"
            class="text-gold hover:underline"
            >Release notes →</a
          >
          <RouterLink to="/versions" class="text-gold hover:underline">Every version →</RouterLink>
        </div>
      </div>
      <ul class="space-y-3">
        <li
          v-for="point in LATEST.highlights"
          :key="point"
          class="flex gap-3 rounded-xl border border-line bg-paper p-4 leading-relaxed"
        >
          <svg class="mt-1 shrink-0 text-gold" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true">
            <path d="m5 12 5 5L20 7" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>{{ point }}</span>
        </li>
      </ul>
    </div>
  </section>

  <!-- Results on Delta -->
  <section class="mx-auto max-w-6xl 2xl:max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 class="text-3xl font-bold tracking-tight">Against real people</h2>
        <p class="mt-3 max-w-2xl leading-relaxed text-ink-soft">
          Every game finished against Argus on Delta is counted, anonymously. Here is how the latest
          versions are doing.
        </p>
      </div>
      <RouterLink to="/play" class="font-semibold text-gold hover:underline">
        All results and play →
      </RouterLink>
    </div>
    <div class="mt-8">
      <DeltaResults :limit="4" />
    </div>
  </section>

  <!-- Last call -->
  <section class="bg-gold-soft">
    <div class="mx-auto flex max-w-6xl 2xl:max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center">
      <div>
        <h2 class="text-2xl font-bold tracking-tight">Think you can beat it?</h2>
        <p class="mt-2 text-ink-soft">
          Start with the version that plays random moves and work your way up.
        </p>
      </div>
      <a
        :href="playUrl()"
        class="rounded-lg bg-ink px-6 py-3 font-semibold text-white transition-colors hover:bg-night-soft"
      >
        Play Argus
      </a>
    </div>
  </section>
</template>
