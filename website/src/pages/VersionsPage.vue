<script setup lang="ts">
import PageHeader from '@/components/PageHeader.vue'
import StrengthChart from '@/components/StrengthChart.vue'
import { playUrl } from '@/config'
import { VERSIONS, engineAsset, formatDate } from '@/data/versions'
</script>

<template>
  <PageHeader eyebrow="Versions" title="Seven versions, one technique at a time">
    Each version of Argus adds a technique, is measured, and is kept. Download any of them, read
    its code, or play against it.
  </PageHeader>

  <div class="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
    <figure class="mx-auto max-w-4xl">
      <div class="card p-4 sm:p-6">
        <StrengthChart />
      </div>
      <figcaption class="caption mt-3">
        <b>Figure 1.</b> Estimated Elo by version. Ratings come from the Strategic Test Suite: 1500
        positions in 15 themes, 0.2 seconds each, turned into a rough Elo estimate (±150). The first
        three versions score too low for the estimate to mean anything.
      </figcaption>
    </figure>

    <h2 class="mt-16 text-2xl sm:text-3xl">Changelog</h2>
    <ol class="mt-6 border-t border-fg">
      <li
        v-for="(version, index) in VERSIONS"
        :id="version.tag"
        :key="version.tag"
        class="grid scroll-mt-20 gap-x-10 gap-y-3 border-b border-line py-8 md:grid-cols-[12rem_minmax(0,1fr)]"
      >
        <div class="font-mono text-sm">
          <p class="text-2xl text-fg">
            {{ version.tag }}<span v-if="index === 0" class="ml-2 align-middle text-xs text-muted">latest</span>
          </p>
          <p v-if="version.release" class="mt-1 text-muted">{{ formatDate(version.release.publishedAt) }}</p>
          <p class="mt-3">
            <template v-if="version.sts">
              <span class="text-fg">~{{ version.sts.elo }} Elo</span>
              <span class="block text-muted">STS {{ version.sts.score }}%</span>
            </template>
            <span v-else class="text-muted">{{ version.strength }}</span>
          </p>
        </div>
        <article>
          <h3 class="text-xl">{{ version.title }}</h3>
          <p class="mt-2 max-w-prose leading-relaxed text-fg-soft">{{ version.summary }}</p>
          <ul class="mt-4 max-w-prose list-disc space-y-1.5 pl-5 text-fg-soft marker:text-muted">
            <li v-for="point in version.highlights" :key="point" class="leading-relaxed">{{ point }}</li>
          </ul>
          <p class="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <a :href="playUrl(version.tag)" class="link">Play {{ version.tag }}</a>
            <a v-if="engineAsset(version)" :href="engineAsset(version)!.url" class="link">Download</a>
            <a v-if="version.release" :href="version.release.url" target="_blank" rel="noopener noreferrer" class="link"
              >Release notes ↗</a
            >
          </p>
        </article>
      </li>
    </ol>
  </div>
</template>
