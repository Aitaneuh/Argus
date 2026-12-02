<script setup lang="ts">
// Estimated rating of each version, oldest to newest. Versions without an STS number get a short
// muted bar, so the history stays complete.
import { computed } from 'vue'
import { VERSIONS } from '@/data/versions'

const props = defineProps<{ dark?: boolean }>()

const WIDTH = 640
const HEIGHT = 260
const TOP = 32
const BOTTOM = 36
const MAX = 3000

const bars = computed(() => {
  const versions = [...VERSIONS].reverse()
  const slot = WIDTH / versions.length
  const barWidth = Math.min(56, slot * 0.6)
  return versions.map((version, index) => {
    const elo = version.sts?.elo ?? null
    const height = elo ? ((HEIGHT - TOP - BOTTOM) * elo) / MAX : 6
    return {
      tag: version.tag,
      label: elo ? `~${elo}` : version.strength,
      x: index * slot + (slot - barWidth) / 2,
      y: HEIGHT - BOTTOM - height,
      width: barWidth,
      height,
      center: index * slot + slot / 2,
      rated: elo !== null,
    }
  })
})

const summary = VERSIONS.filter((version) => version.sts)
  .map((version) => `${version.tag} about ${version.sts!.elo}`)
  .join(', ')

const colors = computed(() =>
  props.dark
    ? { bar: '#eab308', muted: '#334155', text: '#e2e8f0', sub: '#94a3b8', grid: '#1e293b' }
    : { bar: '#a16207', muted: '#d6d3c9', text: '#0f172a', sub: '#64748b', grid: '#e2e0d8' },
)
</script>

<template>
  <svg
    :viewBox="`0 0 ${WIDTH} ${HEIGHT}`"
    class="h-auto w-full"
    role="img"
    :aria-label="`Estimated rating by version: ${summary}. Earlier versions have no estimate.`"
  >
    <line
      v-for="elo in [1000, 2000, 3000]"
      :key="elo"
      x1="0"
      :x2="WIDTH"
      :y1="HEIGHT - BOTTOM - ((HEIGHT - TOP - BOTTOM) * elo) / MAX"
      :y2="HEIGHT - BOTTOM - ((HEIGHT - TOP - BOTTOM) * elo) / MAX"
      :stroke="colors.grid"
      stroke-dasharray="3 5"
    />
    <g v-for="bar in bars" :key="bar.tag">
      <rect
        :x="bar.x"
        :y="bar.y"
        :width="bar.width"
        :height="bar.height"
        rx="4"
        :fill="bar.rated ? colors.bar : colors.muted"
      />
      <text
        :x="bar.center"
        :y="bar.y - 8"
        text-anchor="middle"
        font-family="JetBrains Mono, monospace"
        font-size="16"
        :font-weight="bar.rated ? 600 : 400"
        :fill="bar.rated ? colors.text : colors.sub"
      >
        {{ bar.label }}
      </text>
      <text
        :x="bar.center"
        :y="HEIGHT - 12"
        text-anchor="middle"
        font-family="IBM Plex Sans, sans-serif"
        font-size="16"
        :fill="colors.sub"
      >
        {{ bar.tag }}
      </text>
    </g>
  </svg>
</template>
