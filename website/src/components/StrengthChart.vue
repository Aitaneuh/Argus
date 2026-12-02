<script setup lang="ts">
// Estimated rating of each version, oldest to newest, as a step line with points. Versions
// without an STS number sit on the baseline with their label, so the history stays complete.
import { computed } from 'vue'
import { VERSIONS } from '@/data/versions'

const WIDTH = 640
const HEIGHT = 280
const LEFT = 44
const RIGHT = 20
const TOP = 30
const BOTTOM = 36
const MAX = 3000
const GRID = [0, 1000, 2000, 3000]

const y = (elo: number) => TOP + (HEIGHT - TOP - BOTTOM) * (1 - elo / MAX)

const points = computed(() => {
  const versions = [...VERSIONS].reverse()
  const step = (WIDTH - LEFT - RIGHT) / (versions.length - 1)
  return versions.map((version, index) => {
    const elo = version.sts?.elo ?? null
    return {
      tag: version.tag,
      elo,
      label: elo ? `${elo}` : version.strength,
      x: LEFT + index * step,
      y: y(elo ?? 0),
    }
  })
})

const rated = computed(() => points.value.filter((point) => point.elo !== null))
const line = computed(() => rated.value.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' '))

const summary = VERSIONS.filter((version) => version.sts)
  .map((version) => `${version.tag} about ${version.sts!.elo}`)
  .join(', ')
</script>

<template>
  <svg
    :viewBox="`0 0 ${WIDTH} ${HEIGHT}`"
    class="h-auto w-full"
    role="img"
    :aria-label="`Estimated rating by version: ${summary}. Earlier versions have no estimate.`"
  >
    <g font-family="JetBrains Mono, monospace" font-size="12">
      <g v-for="elo in GRID" :key="elo">
        <line :x1="LEFT" :x2="WIDTH - RIGHT" :y1="y(elo)" :y2="y(elo)" stroke="var(--color-line)" />
        <text v-if="elo" :x="LEFT - 10" :y="y(elo) + 4" text-anchor="end" fill="var(--color-muted)">{{ elo }}</text>
      </g>
      <path :d="line" fill="none" stroke="var(--color-accent)" stroke-width="1.75" stroke-linejoin="round" />
      <g v-for="point in points" :key="point.tag">
        <circle
          :cx="point.x"
          :cy="point.y"
          :r="point.elo ? 4 : 3.5"
          :fill="point.elo ? 'var(--color-accent)' : 'var(--color-bg)'"
          :stroke="point.elo ? 'var(--color-accent)' : 'var(--color-muted)'"
          stroke-width="1.5"
        />
        <text
          v-if="point.elo"
          :x="point.x"
          :y="point.y - 14"
          text-anchor="middle"
          font-weight="600"
          fill="var(--color-fg)"
        >
          {{ point.label }}
        </text>
        <text
          v-else
          :x="point.x"
          :y="point.y - 12"
          text-anchor="middle"
          font-size="11"
          fill="var(--color-muted)"
        >
          {{ point.label }}
        </text>
        <text :x="point.x" :y="HEIGHT - 10" text-anchor="middle" fill="var(--color-fg-soft)">{{ point.tag }}</text>
      </g>
    </g>
  </svg>
</template>
