<script setup lang="ts">
import DeltaResults from '@/components/DeltaResults.vue'
import PageHeader from '@/components/PageHeader.vue'
import { DELTA_URL, playUrl } from '@/config'
import { LATEST, VERSIONS } from '@/data/versions'

// How strong each version is, as a share of the strongest, for the small bar on its card
const strength = (elo: number | undefined) => (elo ? Math.max(8, (elo / 3000) * 100) : 4)
</script>

<template>
  <PageHeader eyebrow="Play" title="Play Argus in your browser">
    Every version runs on Delta, a free chess analysis site, compiled to WebAssembly. The engine
    runs on your own computer: nothing to install, no account. When the game ends, go through it
    move by move with Stockfish.
    <template #actions>
      <a :href="playUrl()" class="btn btn-primary">Play {{ LATEST.tag }}</a>
      <a :href="playUrl('v0')" class="btn btn-ghost">Start with v0</a>
    </template>
  </PageHeader>

  <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
    <section>
      <p class="eyebrow">Choose your opponent</p>
      <h2 class="mt-3 text-2xl font-bold tracking-tight">From random moves to ~{{ LATEST.sts?.elo }}</h2>
      <ul class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <li v-for="version in VERSIONS" :key="version.tag">
          <a :href="playUrl(version.tag)" class="card group flex h-full flex-col p-5">
            <span class="flex items-baseline justify-between gap-4">
              <span class="font-mono text-xl font-bold">{{ version.tag }}</span>
              <span class="font-mono text-sm" :class="version.sts ? 'font-semibold text-fg' : 'text-muted'">
                {{ version.sts ? `~${version.sts.elo}` : version.strength }}
              </span>
            </span>
            <span class="mt-3 h-1 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
              <span class="block h-full rounded-full bg-accent" :style="{ width: `${strength(version.sts?.elo)}%` }" />
            </span>
            <span class="mt-4 text-sm font-semibold">{{ version.title }}</span>
            <span class="mt-1.5 flex-1 text-sm leading-relaxed text-fg-soft">{{ version.summary }}</span>
            <span class="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
              Play {{ version.tag }}
              <span class="transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
            </span>
          </a>
        </li>
      </ul>
    </section>

    <section class="mt-20">
      <p class="eyebrow">Live from Delta</p>
      <h2 class="mt-3 text-2xl font-bold tracking-tight">Results against real people</h2>
      <p class="mt-3 max-w-2xl leading-relaxed text-fg-soft">
        Delta counts the result of every finished game against Argus, without anything that
        identifies the player: the version, who won and how, and the length of the game.
      </p>
      <div class="mt-8">
        <DeltaResults />
      </div>
    </section>

    <section class="mt-20 grid gap-4 md:grid-cols-2">
      <a :href="DELTA_URL" class="card group p-6">
        <h2 class="text-lg font-semibold">Analyze your own games</h2>
        <p class="mt-2 text-sm leading-relaxed text-fg-soft">
          Delta also has an analysis board with Stockfish and an opening explorer, and imports your
          games from Lichess and Chess.com.
        </p>
        <span class="mt-4 inline-block text-sm font-semibold text-accent">Open Delta →</span>
      </a>
      <RouterLink to="/download" class="card group p-6">
        <h2 class="text-lg font-semibold">Prefer your own GUI?</h2>
        <p class="mt-2 text-sm leading-relaxed text-fg-soft">
          The native engine is a few times faster than the browser build, so it plays a little
          stronger. Add it to any UCI chess interface.
        </p>
        <span class="mt-4 inline-block text-sm font-semibold text-accent">Download Argus →</span>
      </RouterLink>
    </section>
  </div>
</template>
