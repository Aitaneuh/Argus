<script setup lang="ts">
import DeltaResults from '@/components/DeltaResults.vue'
import PageHeader from '@/components/PageHeader.vue'
import { DELTA_URL, playUrl } from '@/config'
import { LATEST, VERSIONS } from '@/data/versions'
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

  <div class="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
    <section aria-labelledby="opponents">
      <h2 id="opponents" class="text-2xl sm:text-3xl">
        <span class="secnum">1</span>Choose an opponent
      </h2>
      <p class="mt-2 max-w-prose leading-relaxed text-fg-soft">
        From random moves to ~{{ LATEST.sts?.elo }} Elo. Each row opens that version on Delta.
      </p>
      <div class="mt-6 overflow-x-auto">
        <table class="table-paper min-w-[36rem]">
          <thead>
            <tr>
              <th>Version</th>
              <th>Strength</th>
              <th>What it does</th>
              <th><span class="sr-only">Play</span></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="version in VERSIONS" :key="version.tag">
              <td class="font-mono">{{ version.tag }}</td>
              <td class="font-mono whitespace-nowrap" :class="version.sts ? 'text-fg' : 'text-muted'">
                {{ version.sts ? `~${version.sts.elo}` : version.strength }}
              </td>
              <td class="text-fg-soft">
                <span class="font-medium text-fg">{{ version.title }}.</span> {{ version.summary }}
              </td>
              <td class="text-right whitespace-nowrap">
                <a :href="playUrl(version.tag)" class="link">play {{ version.tag }}</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="mt-16" aria-labelledby="people">
      <h2 id="people" class="text-2xl sm:text-3xl"><span class="secnum">2</span>Results against people</h2>
      <p class="mt-2 max-w-prose leading-relaxed text-fg-soft">
        Delta counts the result of every finished game against Argus, without anything that
        identifies the player: the version, who won and how, and the length of the game.
      </p>
      <div class="mt-6">
        <DeltaResults />
      </div>
    </section>

    <section class="mt-16" aria-labelledby="more">
      <h2 id="more" class="text-2xl sm:text-3xl"><span class="secnum">3</span>Elsewhere</h2>
      <div class="prose-argus max-w-prose">
        <p>
          Delta also has an analysis board with Stockfish and an opening explorer, and imports your
          games from Lichess and Chess.com: <a :href="DELTA_URL" class="link">open Delta</a>.
        </p>
        <p>
          The native engine is a few times faster than the browser build, so it plays a little
          stronger. To use it in your own chess GUI,
          <RouterLink to="/download" class="link">download Argus</RouterLink>.
        </p>
      </div>
    </section>
  </div>
</template>
