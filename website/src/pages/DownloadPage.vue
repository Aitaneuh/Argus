<script setup lang="ts">
import CodeBlock from '@/components/CodeBlock.vue'
import { RELEASES_URL, REPO_URL } from '@/config'
import {
  LATEST,
  VERSIONS,
  bookAsset,
  engineAsset,
  formatDate,
  formatSize,
} from '@/data/versions'

const engine = engineAsset(LATEST)
const book = bookAsset(LATEST)

const OPTIONS = [
  { name: 'Hash', value: 'Size of the transposition table, in MB' },
  { name: 'OwnBook', value: 'Play the first moves from the opening book (on by default)' },
  { name: 'BookFile', value: 'Path to a Polyglot book, gm2001.bin by default' },
  { name: 'SyzygyPath', value: 'Folder with Syzygy tablebases, syzygy/ by default' },
]

const BUILD = `git clone ${REPO_URL}.git
cd Argus
cmake -B build -G "Ninja"
cmake --build build`
</script>

<template>
  <div class="mx-auto max-w-6xl 2xl:max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
    <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">Download Argus</h1>
    <p class="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
      Argus is a command-line engine: it has no board of its own. Add it to a chess GUI to play
      against it or to analyze, or play it in your browser on Delta without installing anything.
    </p>

    <!-- The latest version -->
    <section class="mt-12 rounded-2xl border border-line bg-card p-6 sm:p-8" aria-labelledby="latest">
      <div class="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p class="text-sm font-semibold uppercase tracking-wider text-gold">Latest version</p>
          <h2 id="latest" class="mt-2 text-3xl font-bold">Argus {{ LATEST.tag }}</h2>
          <p v-if="LATEST.release" class="mt-1 text-muted">
            Released {{ formatDate(LATEST.release.publishedAt) }} · about
            {{ LATEST.sts?.elo }} Elo (STS)
          </p>
        </div>
        <a
          v-if="LATEST.release"
          :href="LATEST.release.url"
          target="_blank"
          rel="noopener noreferrer"
          class="font-semibold text-gold hover:underline"
          >Release notes →</a
        >
      </div>

      <div class="mt-8 grid gap-4 sm:grid-cols-2">
        <a
          v-if="engine"
          :href="engine.url"
          class="group flex items-center justify-between gap-4 rounded-xl bg-ink p-5 text-white transition-colors hover:bg-night-soft"
        >
          <span>
            <span class="block font-semibold">Windows x64</span>
            <span class="mt-1 block font-mono text-sm text-slate-400">{{ engine.name }} · {{ formatSize(engine.size) }}</span>
          </span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path d="M12 3v12m0 0 5-5m-5 5-5-5M4 19h16" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
        <a
          v-if="book"
          :href="book.url"
          class="flex items-center justify-between gap-4 rounded-xl border border-line bg-paper p-5 transition-colors hover:border-gold"
        >
          <span>
            <span class="block font-semibold">Opening book (optional)</span>
            <span class="mt-1 block font-mono text-sm text-muted">{{ book.name }} · {{ formatSize(book.size) }}</span>
          </span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path d="M12 3v12m0 0 5-5m-5 5-5-5M4 19h16" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      </div>
      <p class="mt-4 text-sm text-muted">
        Put <code class="font-mono">gm2001.bin</code> next to the engine to use the opening book. On
        Linux or macOS, build Argus from source (below).
      </p>
    </section>

    <!-- Setting it up -->
    <section class="mt-16 grid gap-10 lg:grid-cols-2">
      <div>
        <h2 class="text-2xl font-bold tracking-tight">Use it in a chess GUI</h2>
        <ol class="mt-6 space-y-4">
          <li v-for="(step, index) in [
            'Download and install a chess GUI, for example CuteChess.',
            'In CuteChess, go to Tools → Engines → Add.',
            'Pick the Argus .exe as the command, its folder as the working directory, and UCI as the protocol.',
            'Start a game at any time control: Argus manages its own clock.',
          ]" :key="step" class="flex gap-4">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-soft font-mono font-semibold text-gold">{{ index + 1 }}</span>
            <span class="pt-1 leading-relaxed text-ink-soft">{{ step }}</span>
          </li>
        </ol>
        <p class="mt-6 text-sm text-muted">
          For perfect endgames, put Syzygy tablebase files in a <code class="font-mono">syzygy</code>
          folder next to the engine, or point <code class="font-mono">SyzygyPath</code> to them.
        </p>
      </div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight">UCI options</h2>
        <dl class="mt-6 divide-y divide-line overflow-hidden rounded-xl border border-line bg-card">
          <div v-for="option in OPTIONS" :key="option.name" class="grid gap-1 px-5 py-4 sm:grid-cols-[8rem_1fr]">
            <dt class="font-mono font-semibold">{{ option.name }}</dt>
            <dd class="text-ink-soft">{{ option.value }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- From source -->
    <section class="mt-16">
      <h2 class="text-2xl font-bold tracking-tight">Build from source</h2>
      <p class="mt-3 max-w-2xl leading-relaxed text-ink-soft">
        You need a C++17 compiler (GCC 15+ or Clang), CMake 3.16+ and Ninja. On Windows, use the
        MSYS2 UCRT64 terminal. The engine ends up in <code class="font-mono">build/</code>.
      </p>
      <div class="mt-6 max-w-2xl">
        <CodeBlock :code="BUILD" label="Shell" />
      </div>
    </section>

    <!-- Every version -->
    <section class="mt-16">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <h2 class="text-2xl font-bold tracking-tight">Every version</h2>
        <a :href="RELEASES_URL" target="_blank" rel="noopener noreferrer" class="font-semibold text-gold hover:underline">All releases on GitHub →</a>
      </div>
      <div class="mt-6 overflow-x-auto rounded-xl border border-line bg-card">
        <table class="w-full min-w-[36rem] text-sm">
          <thead>
            <tr class="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
              <th class="px-5 py-3 font-medium">Version</th>
              <th class="px-5 py-3 font-medium">Released</th>
              <th class="px-5 py-3 font-medium">Strength</th>
              <th class="px-5 py-3 font-medium">Download</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="version in VERSIONS" :key="version.tag" class="border-b border-line last:border-0">
              <td class="px-5 py-3">
                <span class="font-semibold">{{ version.tag }}</span>
                <span class="ml-2 text-muted">{{ version.title }}</span>
              </td>
              <td class="px-5 py-3 text-ink-soft">
                {{ version.release ? formatDate(version.release.publishedAt) : '–' }}
              </td>
              <td class="px-5 py-3 font-mono">
                {{ version.sts ? `~${version.sts.elo}` : version.strength }}
              </td>
              <td class="px-5 py-3">
                <a v-if="engineAsset(version)" :href="engineAsset(version)!.url" class="font-medium text-gold hover:underline">
                  .exe · {{ formatSize(engineAsset(version)!.size) }}
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
