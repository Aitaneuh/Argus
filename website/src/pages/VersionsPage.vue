<script setup lang="ts">
import StrengthChart from '@/components/StrengthChart.vue'
import { playUrl } from '@/config'
import { VERSIONS, engineAsset, formatDate } from '@/data/versions'
</script>

<template>
  <div class="mx-auto max-w-6xl 2xl:max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
    <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">Every version</h1>
    <p class="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
      Argus grows one idea at a time. Each version adds a technique, is measured, and is kept, so
      you can download it, read its code or play against it.
    </p>

    <figure class="mt-12 rounded-2xl border border-line bg-card p-6 sm:p-8">
      <figcaption class="font-semibold">Estimated strength by version</figcaption>
      <div class="mt-6">
        <StrengthChart />
      </div>
      <p class="mt-4 text-sm leading-relaxed text-muted">
        Ratings come from the Strategic Test Suite: 1500 positions in 15 themes, 0.2 seconds each,
        turned into a rough Elo estimate (about ±150). The first three versions score too low for
        the estimate to mean anything.
      </p>
    </figure>

    <ol class="relative mt-14 space-y-10 border-l-2 border-line pl-8">
      <li v-for="version in VERSIONS" :id="version.tag" :key="version.tag" class="relative">
        <span
          class="absolute -left-[2.6rem] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-gold bg-paper"
          aria-hidden="true"
        >
          <span class="h-2 w-2 rounded-full bg-gold" />
        </span>
        <div class="rounded-2xl border border-line bg-card p-6">
          <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 class="text-2xl font-bold">
              {{ version.tag }}
              <span class="ml-2 text-lg font-medium text-ink-soft">{{ version.title }}</span>
            </h2>
            <p class="font-mono text-sm">
              <span v-if="version.sts" class="font-semibold"
                >~{{ version.sts.elo }}
                <span class="font-normal text-muted">· STS {{ version.sts.score }}%</span></span
              >
              <span v-else class="text-muted">{{ version.strength }}</span>
            </p>
          </div>
          <p v-if="version.release" class="mt-1 text-sm text-muted">
            {{ formatDate(version.release.publishedAt) }}
          </p>
          <p class="mt-4 leading-relaxed text-ink-soft">{{ version.summary }}</p>
          <ul class="mt-4 grid gap-2 sm:grid-cols-2">
            <li v-for="point in version.highlights" :key="point" class="flex gap-2 text-sm leading-relaxed">
              <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
              <span>{{ point }}</span>
            </li>
          </ul>
          <div class="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <a :href="playUrl(version.tag)" class="text-gold hover:underline">Play this version →</a>
            <a v-if="engineAsset(version)" :href="engineAsset(version)!.url" class="text-gold hover:underline">Download</a>
            <a
              v-if="version.release"
              :href="version.release.url"
              target="_blank"
              rel="noopener noreferrer"
              class="text-gold hover:underline"
              >Release notes</a
            >
          </div>
        </div>
      </li>
    </ol>
  </div>
</template>
