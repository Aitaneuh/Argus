<script setup lang="ts">
import PageHeader from '@/components/PageHeader.vue'
import StrengthChart from '@/components/StrengthChart.vue'
import { playUrl } from '@/config'
import { VERSIONS, engineAsset, formatDate } from '@/data/versions'
</script>

<template>
  <PageHeader eyebrow="Versions" title="Seven versions, one idea at a time">
    Each version of Argus adds a technique, is measured, and is kept. Download any of them, read
    its code, or play against it.
  </PageHeader>

  <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
    <figure class="card p-5 sm:p-8">
      <figcaption class="flex flex-wrap items-baseline justify-between gap-2">
        <span class="font-semibold">Estimated Elo by version</span>
        <span class="font-mono text-xs text-muted">STS · native engine · ±150</span>
      </figcaption>
      <div class="mx-auto mt-6 max-w-4xl">
        <StrengthChart />
      </div>
      <p class="mt-4 text-sm leading-relaxed text-muted">
        Ratings come from the Strategic Test Suite: 1500 positions in 15 themes, 0.2 seconds each,
        turned into a rough Elo estimate. The first three versions score too low for the estimate to
        mean anything.
      </p>
    </figure>

    <ol class="relative mt-16 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[0.6rem] before:w-px before:bg-line-strong sm:before:left-[0.85rem]">
      <li v-for="(version, index) in VERSIONS" :id="version.tag" :key="version.tag" class="relative scroll-mt-24 pl-8 sm:pl-12">
        <span
          class="absolute top-6 left-0 flex h-5 w-5 items-center justify-center rounded-full border bg-bg sm:left-1"
          :class="index === 0 ? 'border-accent' : 'border-line-strong'"
          aria-hidden="true"
        >
          <span class="h-2 w-2 rounded-full" :class="index === 0 ? 'bg-accent' : 'bg-muted'" />
        </span>
        <article class="card p-6">
          <div class="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
            <div>
              <h2 class="flex flex-wrap items-baseline gap-x-3 text-xl font-bold">
                <span class="font-mono">{{ version.tag }}</span>
                <span class="font-semibold text-fg-soft">{{ version.title }}</span>
                <span v-if="index === 0" class="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-xs font-semibold text-accent">latest</span>
              </h2>
              <p v-if="version.release" class="mt-1 font-mono text-xs text-muted">
                {{ formatDate(version.release.publishedAt) }}
              </p>
            </div>
            <p class="text-right font-mono">
              <template v-if="version.sts">
                <span class="text-lg font-semibold">~{{ version.sts.elo }}</span>
                <span class="block text-xs text-muted">STS {{ version.sts.score }}%</span>
              </template>
              <span v-else class="text-sm text-muted">{{ version.strength }}</span>
            </p>
          </div>
          <p class="mt-4 leading-relaxed text-fg-soft">{{ version.summary }}</p>
          <ul class="mt-4 grid gap-x-6 gap-y-2 md:grid-cols-2">
            <li v-for="point in version.highlights" :key="point" class="flex gap-2.5 text-sm leading-relaxed">
              <span class="font-mono text-accent" aria-hidden="true">+</span>
              <span class="text-fg-soft">{{ point }}</span>
            </li>
          </ul>
          <div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-4 text-sm">
            <a :href="playUrl(version.tag)" class="link">Play {{ version.tag }} →</a>
            <a v-if="engineAsset(version)" :href="engineAsset(version)!.url" class="font-medium text-fg-soft transition-colors hover:text-fg">Download</a>
            <a
              v-if="version.release"
              :href="version.release.url"
              target="_blank"
              rel="noopener noreferrer"
              class="font-medium text-fg-soft transition-colors hover:text-fg"
              >Release notes</a
            >
          </div>
        </article>
      </li>
    </ol>
  </div>
</template>
