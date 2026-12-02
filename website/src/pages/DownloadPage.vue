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

  <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
    <!-- The latest version -->
    <section class="card relative overflow-hidden p-6 sm:p-8" aria-labelledby="latest">
      <div class="glow pointer-events-none absolute -top-32 -right-24 h-72 w-[30rem]" aria-hidden="true" />
      <div class="relative flex flex-wrap items-start justify-between gap-6">
        <div>
          <p class="eyebrow">Latest release</p>
          <h2 id="latest" class="mt-2 text-3xl font-bold tracking-tight">
            Argus {{ LATEST.tag }} <span class="text-fg-soft">· {{ LATEST.title }}</span>
          </h2>
          <p v-if="LATEST.release" class="mt-2 font-mono text-sm text-muted">
            {{ formatDate(LATEST.release.publishedAt) }} · ~{{ LATEST.sts?.elo }} Elo (STS)
          </p>
        </div>
        <a v-if="LATEST.release" :href="LATEST.release.url" target="_blank" rel="noopener noreferrer" class="link">
          Release notes →
        </a>
      </div>

      <div class="relative mt-8 grid gap-4 md:grid-cols-2">
        <a
          v-if="engine"
          :href="engine.url"
          class="group flex items-center justify-between gap-4 rounded-xl border border-accent/40 bg-accent-soft p-5 transition-colors hover:border-accent"
        >
          <span class="flex items-center gap-4">
            <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-ink">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3 5.5 10 4.5v7H3v-6Zm8-1.1L21 3v8.5H11V4.4ZM3 12.5h7v7l-7-1v-6Zm8 0h10V21l-10-1.4v-7.1Z" />
              </svg>
            </span>
            <span>
              <span class="block font-semibold">Windows x64</span>
              <span class="mt-0.5 block font-mono text-xs text-fg-soft">{{ engine.name }} · {{ formatSize(engine.size) }}</span>
            </span>
          </span>
          <svg class="shrink-0 text-accent" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path d="M12 3v12m0 0 5-5m-5 5-5-5M4 19h16" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
        <a
          v-if="book"
          :href="book.url"
          class="flex items-center justify-between gap-4 rounded-xl border border-line-strong bg-surface-2/60 p-5 transition-colors hover:border-accent/50"
        >
          <span class="flex items-center gap-4">
            <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line-strong text-fg-soft">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2V5Zm0 14a2 2 0 0 1 2-2h12" stroke-linejoin="round" />
              </svg>
            </span>
            <span>
              <span class="block font-semibold">Opening book <span class="font-normal text-muted">(optional)</span></span>
              <span class="mt-0.5 block font-mono text-xs text-fg-soft">{{ book.name }} · {{ formatSize(book.size) }}</span>
            </span>
          </span>
          <svg class="shrink-0 text-fg-soft" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path d="M12 3v12m0 0 5-5m-5 5-5-5M4 19h16" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      </div>
      <p class="relative mt-4 text-sm text-muted">
        Put <code class="inline">gm2001.bin</code> next to the engine to use the opening book. On Linux
        or macOS, <a href="#source" class="link font-normal">build Argus from source</a>.
      </p>
    </section>

    <!-- Setting it up -->
    <section class="mt-20 grid gap-12 lg:grid-cols-2">
      <div>
        <p class="eyebrow">Setup</p>
        <h2 class="mt-3 text-2xl font-bold tracking-tight">Use it in a chess GUI</h2>
        <ol class="mt-8 space-y-0">
          <li v-for="(step, index) in STEPS" :key="step" class="relative flex gap-4 pb-7 last:pb-0">
            <span
              v-if="index < STEPS.length - 1"
              class="absolute top-9 bottom-1 left-[1.05rem] w-px bg-line-strong"
              aria-hidden="true"
            />
            <span class="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface font-mono text-sm text-accent">
              {{ index + 1 }}
            </span>
            <span class="pt-1.5 leading-relaxed text-fg-soft">{{ step }}</span>
          </li>
        </ol>
        <p class="mt-8 text-sm leading-relaxed text-muted">
          For perfect endgames, put Syzygy tablebase files in a <code class="inline">syzygy</code>
          folder next to the engine, or point <code class="inline">SyzygyPath</code> to them.
        </p>
      </div>
      <div>
        <p class="eyebrow">Configuration</p>
        <h2 class="mt-3 text-2xl font-bold tracking-tight">UCI options</h2>
        <dl class="card mt-8 divide-y divide-line overflow-hidden">
          <div v-for="option in OPTIONS" :key="option.name" class="grid gap-1 px-5 py-4 sm:grid-cols-[8.5rem_1fr]">
            <dt class="font-mono text-sm font-semibold text-accent">{{ option.name }}</dt>
            <dd class="text-sm text-fg-soft">{{ option.value }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- From source -->
    <section id="source" class="mt-20 grid scroll-mt-24 gap-8 lg:grid-cols-2 lg:items-center">
      <div>
        <p class="eyebrow">From source</p>
        <h2 class="mt-3 text-2xl font-bold tracking-tight">Build it yourself</h2>
        <p class="mt-4 leading-relaxed text-fg-soft">
          You need a C++17 compiler (GCC 15+ or Clang), CMake 3.16+ and Ninja. On Windows, use the
          MSYS2 UCRT64 terminal. The engine ends up in <code class="inline">build/</code>.
        </p>
      </div>
      <CodeBlock :code="BUILD" label="shell" />
    </section>

    <!-- Every version -->
    <section class="mt-20">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="eyebrow">Archive</p>
          <h2 class="mt-3 text-2xl font-bold tracking-tight">Every version</h2>
        </div>
        <a :href="RELEASES_URL" target="_blank" rel="noopener noreferrer" class="link">All releases on GitHub →</a>
      </div>
      <div class="card mt-8 overflow-x-auto">
        <table class="w-full min-w-[40rem] text-sm">
          <thead>
            <tr class="border-b border-line text-left font-mono text-xs text-muted">
              <th class="px-5 py-3 font-normal">version</th>
              <th class="px-5 py-3 font-normal">released</th>
              <th class="px-5 py-3 font-normal">strength</th>
              <th class="px-5 py-3 text-right font-normal">download</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="version in VERSIONS" :key="version.tag" class="border-b border-line transition-colors last:border-0 hover:bg-surface-2/60">
              <td class="px-5 py-3.5">
                <span class="font-mono font-semibold">{{ version.tag }}</span>
                <span class="ml-3 text-fg-soft">{{ version.title }}</span>
              </td>
              <td class="px-5 py-3.5 text-fg-soft">
                {{ version.release ? formatDate(version.release.publishedAt) : '–' }}
              </td>
              <td class="px-5 py-3.5 font-mono" :class="version.sts ? 'text-fg' : 'text-muted'">
                {{ version.sts ? `~${version.sts.elo}` : version.strength }}
              </td>
              <td class="px-5 py-3.5 text-right">
                <a v-if="engineAsset(version)" :href="engineAsset(version)!.url" class="link font-mono text-xs">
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
