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
const area = computed(() => {
  const first = rated.value[0]!
  const last = rated.value[rated.value.length - 1]!
  return `${line.value} L${last.x} ${y(0)} L${first.x} ${y(0)} Z`
})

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
    <defs>
      <linearGradient id="strength-fill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f2b53a" stop-opacity="0.28" />
        <stop offset="100%" stop-color="#f2b53a" stop-opacity="0" />
      </linearGradient>
    </defs>
    <g font-family="JetBrains Mono, monospace" font-size="13">
      <g v-for="elo in GRID" :key="elo">
        <line :x1="LEFT" :x2="WIDTH - RIGHT" :y1="y(elo)" :y2="y(elo)" stroke="#1a2230" />
        <text v-if="elo" :x="LEFT - 10" :y="y(elo) + 4" text-anchor="end" fill="#7f899b">{{ elo }}</text>
      </g>
      <path :d="area" fill="url(#strength-fill)" />
      <path :d="line" fill="none" stroke="#f2b53a" stroke-width="2.5" stroke-linejoin="round" />
      <g v-for="point in points" :key="point.tag">
        <circle
          :cx="point.x"
          :cy="point.y"
          :r="point.elo ? 5 : 3.5"
          :fill="point.elo ? '#06080c' : '#2a3446'"
          :stroke="point.elo ? '#f2b53a' : 'none'"
          stroke-width="2.5"
        />
        <text
          v-if="point.elo"
          :x="point.x"
          :y="point.y - 14"
          text-anchor="middle"
          font-weight="600"
          fill="#e8ebf1"
        >
          {{ point.label }}
        </text>
        <text
          v-else
          :x="point.x"
          :y="point.y - 12"
          text-anchor="middle"
          font-size="11"
          fill="#7f899b"
        >
          {{ point.label }}
        </text>
        <text :x="point.x" :y="HEIGHT - 10" text-anchor="middle" fill="#aab3c2">{{ point.tag }}</text>
      </g>
    </g>
  </svg>
</template>
