<script setup lang="ts">
import CodeBlock from '@/components/CodeBlock.vue'
import PageHeader from '@/components/PageHeader.vue'
import { RELEASES_URL, REPO_URL, playUrl } from '@/config'
import { LATEST, VERSIONS, bookAsset, engineAsset, formatDate, formatSize } from '@/data/versions'

const engine = engineAsset(LATEST)
const book = bookAsset(LATEST)

const STEPS = [
  'Install a chess GUI, for example CuteChess.',
  'In CuteChess, open Tools → Engines → Add.',
  'Choose the Argus .exe as the command, its folder as the working directory, and UCI as the protocol.',
  'Start a game at any time control: Argus manages its own clock.',
]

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
  <PageHeader eyebrow="Download" title="Get Argus">
    Argus is a command-line engine with no board of its own: add it to a chess GUI to play or
    analyze with it. Or
    <a :href="playUrl()" class="link">play it in your browser</a> without installing anything.
  </PageHeader>

  <div class="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
    <!-- The latest version -->
    <section aria-labelledby="latest">
      <div class="flex flex-wrap items-baseline justify-between gap-4">
        <h2 id="latest" class="text-2xl sm:text-3xl">
          <span class="secnum">1</span>Latest release: {{ LATEST.tag }}
          <span class="font-normal text-fg-soft">· {{ LATEST.title }}</span>
        </h2>
        <a v-if="LATEST.release" :href="LATEST.release.url" target="_blank" rel="noopener noreferrer" class="link text-sm">
          Release notes ↗
        </a>
      </div>
      <p v-if="LATEST.release" class="mt-2 font-mono text-sm text-muted">
        {{ formatDate(LATEST.release.publishedAt) }} · ~{{ LATEST.sts?.elo }} Elo (STS)
      </p>

      <div class="mt-6 overflow-x-auto">
        <table class="table-paper min-w-[32rem]">
          <thead>
            <tr>
              <th>File</th>
              <th>Platform</th>
              <th class="num">Size</th>
              <th><span class="sr-only">Download</span></th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="engine">
              <td class="font-mono">{{ engine.name }}</td>
              <td>Windows x64</td>
              <td class="num">{{ formatSize(engine.size) }}</td>
              <td class="text-right"><a :href="engine.url" class="btn btn-primary !min-h-9 !py-1 text-sm">Download</a></td>
            </tr>
            <tr v-if="book">
              <td class="font-mono">{{ book.name }}</td>
              <td>Opening book <span class="text-muted">(optional)</span></td>
              <td class="num">{{ formatSize(book.size) }}</td>
              <td class="text-right"><a :href="book.url" class="btn btn-ghost !min-h-9 !py-1 text-sm">Download</a></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="mt-3 text-sm text-muted">
        Put <code class="inline">gm2001.bin</code> next to the engine to use the opening book. On Linux
        or macOS, <a href="#source" class="link">build Argus from source</a>.
      </p>
    </section>

    <!-- Setting it up -->
    <section class="mt-16 grid gap-12 lg:grid-cols-2">
      <div>
        <h2 class="text-2xl sm:text-3xl"><span class="secnum">2</span>Use it in a chess GUI</h2>
        <ol class="mt-6 list-decimal space-y-3 pl-6 text-fg-soft marker:font-mono marker:text-sm marker:text-muted">
          <li v-for="step in STEPS" :key="step" class="pl-1 leading-relaxed">{{ step }}</li>
        </ol>
        <p class="mt-6 text-sm leading-relaxed text-muted">
          For perfect endgames, put Syzygy tablebase files in a <code class="inline">syzygy</code>
          folder next to the engine, or point <code class="inline">SyzygyPath</code> to them.
        </p>
      </div>
      <div>
        <h2 class="text-2xl sm:text-3xl"><span class="secnum">3</span>UCI options</h2>
        <table class="table-paper mt-6">
          <thead>
            <tr>
              <th>Option</th>
              <th>Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="option in OPTIONS" :key="option.name">
              <td class="font-mono">{{ option.name }}</td>
              <td class="text-fg-soft">{{ option.value }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- From source -->
    <section id="source" class="mt-16 grid scroll-mt-20 gap-8 lg:grid-cols-2">
      <div>
        <h2 class="text-2xl sm:text-3xl"><span class="secnum">4</span>Build from source</h2>
        <p class="mt-4 max-w-prose leading-relaxed text-fg-soft">
          You need a C++17 compiler (GCC 15+ or Clang), CMake 3.16+ and Ninja. On Windows, use the
          MSYS2 UCRT64 terminal. The engine ends up in <code class="inline">build/</code>.
        </p>
      </div>
      <CodeBlock :code="BUILD" label="shell" />
    </section>

    <!-- Every version -->
    <section class="mt-16">
      <div class="flex flex-wrap items-baseline justify-between gap-4">
        <h2 class="text-2xl sm:text-3xl"><span class="secnum">5</span>Every version</h2>
        <a :href="RELEASES_URL" target="_blank" rel="noopener noreferrer" class="link text-sm">All releases on GitHub ↗</a>
      </div>
      <div class="mt-6 overflow-x-auto">
        <table class="table-paper min-w-[36rem]">
          <thead>
            <tr>
              <th>Version</th>
              <th>Released</th>
              <th class="num">Strength</th>
              <th class="num">Download</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="version in VERSIONS" :key="version.tag">
              <td>
                <span class="font-mono">{{ version.tag }}</span>
                <span class="ml-3 text-fg-soft">{{ version.title }}</span>
              </td>
              <td class="text-fg-soft">
                {{ version.release ? formatDate(version.release.publishedAt) : '–' }}
              </td>
              <td class="num" :class="version.sts ? 'text-fg' : 'text-muted'">
                {{ version.sts ? `~${version.sts.elo}` : version.strength }}
              </td>
              <td class="num">
                <a v-if="engineAsset(version)" :href="engineAsset(version)!.url" class="link text-xs">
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
