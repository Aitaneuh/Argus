<script setup lang="ts">
import DeltaResults from '@/components/DeltaResults.vue'
import { DELTA_URL, playUrl } from '@/config'
import { VERSIONS } from '@/data/versions'
</script>

<template>
  <section class="bg-night text-white">
    <div class="mx-auto max-w-6xl 2xl:max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
      <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">Play Argus in your browser</h1>
      <p class="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
        Every version of Argus runs on Delta, a free chess analysis site, compiled to WebAssembly.
        The engine runs on your own computer, nothing to install, no account. When the game ends,
        analyze it move by move with Stockfish.
      </p>
      <a
        :href="playUrl()"
        class="mt-8 inline-flex rounded-lg bg-gold-bright px-6 py-3 font-semibold text-night transition-colors hover:bg-yellow-400"
      >
        Play the latest version
      </a>
    </div>
  </section>

  <div class="mx-auto max-w-6xl 2xl:max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
    <section>
      <h2 class="text-2xl font-bold tracking-tight">Choose your opponent</h2>
      <p class="mt-3 max-w-2xl leading-relaxed text-ink-soft">
        Start with the version that plays random moves and work your way up. Each one opens on
        Delta, ready to play.
      </p>
      <ul class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <li v-for="version in VERSIONS" :key="version.tag">
          <a
            :href="playUrl(version.tag)"
            class="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition-colors hover:border-gold"
          >
            <span class="flex items-baseline justify-between gap-4">
              <span class="text-xl font-bold">{{ version.tag }}</span>
              <span class="font-mono text-sm" :class="version.sts ? 'font-semibold' : 'text-muted'">
                {{ version.sts ? `~${version.sts.elo}` : version.strength }}
              </span>
            </span>
            <span class="mt-1 text-sm font-medium text-ink-soft">{{ version.title }}</span>
            <span class="mt-3 flex-1 text-sm leading-relaxed text-muted">{{ version.summary }}</span>
            <span class="mt-4 text-sm font-semibold text-gold group-hover:underline">Play {{ version.tag }} →</span>
          </a>
        </li>
      </ul>
    </section>

    <section class="mt-16">
      <h2 class="text-2xl font-bold tracking-tight">Results on Delta</h2>
      <p class="mt-3 max-w-2xl leading-relaxed text-ink-soft">
        Delta counts the result of every finished game against Argus, without anything that
        identifies the player: the version, who won and how, and the length of the game.
      </p>
      <div class="mt-8">
        <DeltaResults />
      </div>
    </section>

    <section class="mt-16 grid gap-6 md:grid-cols-2">
      <div class="rounded-2xl border border-line bg-card p-6">
        <h2 class="text-lg font-semibold">Analyze positions</h2>
        <p class="mt-2 text-sm leading-relaxed text-ink-soft">
          Delta also has an analysis board with Stockfish and an opening explorer, and can import
          your games from Lichess and Chess.com.
        </p>
        <a :href="DELTA_URL" class="mt-4 inline-block text-sm font-semibold text-gold hover:underline">Open Delta →</a>
      </div>
      <div class="rounded-2xl border border-line bg-card p-6">
        <h2 class="text-lg font-semibold">Prefer your own GUI?</h2>
        <p class="mt-2 text-sm leading-relaxed text-ink-soft">
          The native engine is a few times faster than the browser build, so it plays a little
          stronger. Download it and add it to any UCI chess interface.
        </p>
        <RouterLink to="/download" class="mt-4 inline-block text-sm font-semibold text-gold hover:underline">Download Argus →</RouterLink>
      </div>
    </section>
  </div>
</template>
