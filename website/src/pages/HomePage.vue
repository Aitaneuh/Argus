<script setup lang="ts">
import DeltaResults from '@/components/DeltaResults.vue'
import EngineConsole from '@/components/EngineConsole.vue'
import StrengthChart from '@/components/StrengthChart.vue'
import { useDeltaStats } from '@/composables/useDeltaStats'
import { RELEASES_URL, REPO_URL, playUrl } from '@/config'
import { SEARCH_LINES } from '@/data/search'
import { LATEST, VERSIONS, engineAsset, formatDate, formatSize } from '@/data/versions'

const latestFile = engineAsset(LATEST)
const deepest = SEARCH_LINES[SEARCH_LINES.length - 1]!
const { totalGames, loaded, failed } = useDeltaStats()

// Table 1: the latest version in numbers
const SUMMARY = [
  ['Language', 'C++17'],
  ['Protocol', 'UCI'],
  ['Search', 'Alpha-beta (PVS), iterative deepening'],
  ['Evaluation', 'Hand-written, tapered; no neural network'],
  ['STS score', `${LATEST.sts!.score}% (1500 positions, 0.2 s each)`],
  ['Estimated Elo', `~${LATEST.sts!.elo} ± 150`],
  ['Depth in 1 s', `${deepest.depth} plies (position of Figure 1)`],
  ['Speed', `${(deepest.nps / 1e6).toFixed(2)} M nodes/s`],
]

const COMPONENTS = [
  {
    id: 'search',
    title: 'Search',
    text: 'Negamax alpha-beta with iterative deepening, principal variation search, aspiration windows, null move pruning, late move reductions, futility pruning and a quiescence search ordered by static exchange evaluation.',
  },
  {
    id: 'ordering',
    title: 'Move ordering and memory',
    text: 'A transposition table, MVV-LVA for captures, killer moves and a history heuristic for quiet moves, so the best move is usually searched first.',
  },
  {
    id: 'evaluation',
    title: 'Evaluation',
    text: 'Tapered piece-square tables (PeSTO values), pawn structure, mobility and king safety, in centipawns from the side to move. Every term is readable.',
  },
  {
    id: 'knowledge',
    title: 'Knowledge',
    text: 'A Polyglot opening book built from grandmaster games for the first moves, and Syzygy tablebases for exact endgames.',
  },
]

// Table 2: each version's change and what it measured, oldest first
const ABLATION = [...VERSIONS].reverse().map((version, index, list) => {
  const previous = list[index - 1]?.sts
  return {
    tag: version.tag,
    change: version.title,
    score: version.sts?.score,
    elo: version.sts?.elo,
    delta: version.sts && previous ? version.sts.elo - previous.elo : null,
    note: version.sts ? '' : version.strength.toLowerCase(),
  }
})
</script>

<template>
  <article class="mx-auto max-w-6xl px-4 sm:px-6">
    <!-- Title block -->
    <header class="grid gap-12 pt-14 pb-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.2fr)] lg:gap-14 lg:pt-20">
      <div>
        <p class="eyebrow">
          Technical report · Argus {{ LATEST.tag }}<template v-if="LATEST.release">
            · {{ formatDate(LATEST.release.publishedAt) }}</template
          >
        </p>
        <h1 class="mt-4 text-4xl leading-[1.12] text-balance sm:text-5xl">
          Argus: a classical chess engine, built one technique at a time
        </h1>
        <p class="mt-4 text-fg-soft">
          Aitaneuh ·
          <a :href="REPO_URL" target="_blank" rel="noopener noreferrer" class="link">code</a> ·
          <a :href="RELEASES_URL" target="_blank" rel="noopener noreferrer" class="link">releases</a> ·
          <RouterLink to="/about#cite" class="link">cite</RouterLink>
        </p>

        <section class="mt-8 border-l-2 border-fg pl-5" aria-labelledby="abstract">
          <h2 id="abstract" class="font-sans text-sm font-semibold tracking-wide uppercase">Abstract</h2>
          <p class="mt-2 leading-relaxed text-pretty text-fg-soft">
            Argus is an open source UCI chess engine written from scratch in C++17. It started as a
            program that plays random legal moves; each release since has added one technique and
            been measured on the Strategic Test Suite (STS). The current version,
            {{ LATEST.tag }}, combines an alpha-beta search with a hand-written evaluation and
            reaches an estimated {{ LATEST.sts!.elo }} Elo. Every version is kept: it can be
            downloaded, read, or played in the browser.
          </p>
        </section>

        <div class="mt-8 flex flex-wrap gap-3">
          <RouterLink to="/download" class="btn btn-primary">
            Download {{ LATEST.tag }}
            <span v-if="latestFile" class="font-mono text-xs opacity-70">.exe · {{ formatSize(latestFile.size) }}</span>
          </RouterLink>
          <a :href="playUrl()" class="btn btn-ghost">Play in the browser</a>
        </div>
      </div>

      <figure>
        <EngineConsole />
        <figcaption class="caption mt-3">
          <b>Figure 1.</b> A one-second search by Argus {{ LATEST.tag }} from the Giuoco Pianissimo,
          Black to move, replayed from its UCI output. Scores are in centipawns from Black's side;
          the search reaches depth {{ deepest.depth }} and settles on Bb6.
        </figcaption>
      </figure>
    </header>

    <!-- 1 Overview -->
    <section class="grid gap-10 border-t border-line py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14" aria-labelledby="overview">
      <div>
        <h2 id="overview" class="text-2xl sm:text-3xl"><span class="secnum">1</span>Overview</h2>
        <div class="prose-argus max-w-prose">
          <p>
            Argus is a classical engine: a search that looks ahead through moves and replies, and an
            evaluation that scores the positions it reaches. There is no neural network, so every
            decision it makes can be traced back to code you can read.
          </p>
          <p>
            The project is built incrementally. Seven versions so far, from
            <span class="font-mono text-fg">v0</span> (random moves) to
            <span class="font-mono text-fg">{{ LATEST.tag }}</span>, each one a tagged release with
            its own binary and measurement, so the history of the engine doubles as a walk through
            chess programming.
          </p>
        </div>
      </div>
      <div>
        <table class="table-paper">
          <caption class="caption mb-3 text-left"><b>Table 1.</b> Argus {{ LATEST.tag }} at a glance.</caption>
          <tbody>
            <tr v-for="[name, value] in SUMMARY" :key="name">
              <td class="w-40 text-muted">{{ name }}</td>
              <td>{{ value }}</td>
            </tr>
            <tr v-if="loaded && !failed">
              <td class="w-40 text-muted">Games on Delta</td>
              <td>{{ totalGames.toLocaleString('en-US') }} against people, all versions</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 2 Method -->
    <section class="border-t border-line py-14" aria-labelledby="method">
      <div class="flex flex-wrap items-baseline justify-between gap-4">
        <h2 id="method" class="text-2xl sm:text-3xl"><span class="secnum">2</span>Method</h2>
        <RouterLink to="/engine" class="link text-sm">Full description →</RouterLink>
      </div>
      <div class="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
        <section v-for="(part, index) in COMPONENTS" :key="part.id">
          <h3 class="text-lg">
            <span class="secnum">2.{{ index + 1 }}</span>
            <RouterLink :to="`/engine#${part.id}`" class="hover:text-accent">{{ part.title }}</RouterLink>
          </h3>
          <p class="mt-2 max-w-prose leading-relaxed text-fg-soft">{{ part.text }}</p>
        </section>
      </div>
    </section>

    <!-- 3 Results -->
    <section class="border-t border-line py-14" aria-labelledby="results">
      <h2 id="results" class="text-2xl sm:text-3xl"><span class="secnum">3</span>Results</h2>

      <h3 class="mt-8 text-lg"><span class="secnum">3.1</span>Strength by version</h3>
      <p class="mt-2 max-w-prose leading-relaxed text-fg-soft">
        Each release is rated on STS with the native build and run side by side with the version
        before it on the same machine, so a gain reflects the engine, not the hardware.
      </p>
      <div class="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12">
        <figure>
          <div class="card p-4 sm:p-6">
            <StrengthChart />
          </div>
          <figcaption class="caption mt-3">
            <b>Figure 2.</b> Estimated Elo by version, from the STS score (±150). v0–v2 score too
            low for the estimate to mean anything and are shown on the axis.
          </figcaption>
        </figure>
        <div class="overflow-x-auto">
          <table class="table-paper">
            <caption class="caption mb-3 text-left">
              <b>Table 2.</b> What each version added and what it measured. Δ is against the previous
              rated version.
            </caption>
            <thead>
              <tr>
                <th>Ver.</th>
                <th>Change</th>
                <th class="num">STS %</th>
                <th class="num">Elo</th>
                <th class="num">Δ</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in ABLATION" :key="row.tag">
                <td class="font-mono">
                  <RouterLink :to="`/versions#${row.tag}`" class="link">{{ row.tag }}</RouterLink>
                </td>
                <td class="text-fg-soft">{{ row.change }}</td>
                <td class="num">{{ row.score ?? '–' }}</td>
                <td class="num">{{ row.elo ?? row.note }}</td>
                <td class="num" :class="row.delta ? 'font-semibold' : 'text-muted'">
                  {{ row.delta ? `+${row.delta}` : '' }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <h3 class="mt-14 text-lg"><span class="secnum">3.2</span>Against human players</h3>
      <p class="mt-2 max-w-prose leading-relaxed text-fg-soft">
        Every game finished against Argus on Delta, where each version runs in the browser, is
        counted anonymously. The latest versions:
      </p>
      <div class="mt-6">
        <p class="caption mb-3"><b>Table 3.</b> Results of games against people, live from Delta.</p>
        <DeltaResults :limit="4" />
      </div>
      <RouterLink to="/play" class="link mt-4 inline-block text-sm">All versions →</RouterLink>
    </section>

    <!-- 4 Availability -->
    <section class="border-t border-line py-14" aria-labelledby="availability">
      <h2 id="availability" class="text-2xl sm:text-3xl"><span class="secnum">4</span>Availability</h2>
      <div class="prose-argus max-w-prose">
        <p>
          Argus is free software under the MIT license. Windows binaries of every version are on the
          <RouterLink to="/download" class="link">download page</RouterLink>; on Linux and macOS it
          <RouterLink to="/download#source" class="link">builds from source</RouterLink> with CMake.
          It plugs into any UCI chess GUI. Every version can also be
          <a :href="playUrl('v0')" class="link">played in the browser</a>, starting from
          <span class="font-mono text-fg">v0</span>, with no account and nothing to install.
        </p>
      </div>
    </section>
  </article>
</template>
