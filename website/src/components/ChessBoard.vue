<script setup lang="ts">
// A static board drawn from a FEN, with an optional arrow for the engine's move.
// Pieces: cburnett set by Colin M. L. Burnett (CC BY-SA 3.0).
import { computed } from 'vue'

const props = defineProps<{ fen: string; arrow?: string; label: string }>()

const FILES = 'abcdefgh'

const pieces = computed(() => {
  const rows = props.fen.split(' ')[0]!.split('/')
  const list: { key: string; x: number; y: number; src: string }[] = []
  rows.forEach((row, y) => {
    let x = 0
    for (const char of row) {
      if (/\d/.test(char)) {
        x += Number(char)
        continue
      }
      const color = char === char.toUpperCase() ? 'w' : 'b'
      list.push({ key: `${x}${y}`, x, y, src: `/pieces/${color}${char.toUpperCase()}.svg` })
      x++
    }
  })
  return list
})

// Centre of a square like "c5", in board units
const centre = (square: string) => ({
  x: FILES.indexOf(square[0]!) + 0.5,
  y: 8 - Number(square[1]) + 0.5,
})

const move = computed(() => {
  if (!props.arrow) return null
  const from = centre(props.arrow.slice(0, 2))
  const to = centre(props.arrow.slice(2, 4))
  // Stop the shaft short of the arrow head
  const dx = to.x - from.x
  const dy = to.y - from.y
  const length = Math.hypot(dx, dy)
  const end = { x: to.x - (dx / length) * 0.32, y: to.y - (dy / length) * 0.32 }
  return { from, end, squares: [from, to] }
})
</script>

<template>
  <svg viewBox="0 0 8 8" class="block h-auto w-full" role="img" :aria-label="label">
    <defs>
      <marker id="arrow-head" viewBox="0 0 10 10" refX="3" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto">
        <path d="M0 0 10 5 0 10z" fill="var(--color-accent)" />
      </marker>
    </defs>
    <g v-for="rank in 8" :key="rank">
      <rect
        v-for="file in 8"
        :key="file"
        :x="file - 1"
        :y="rank - 1"
        width="1"
        height="1"
        :fill="(file + rank) % 2 === 0 ? 'var(--color-board-light)' : 'var(--color-board-dark)'"
      />
    </g>
    <template v-if="move">
      <rect
        v-for="(square, index) in move.squares"
        :key="index"
        :x="square.x - 0.5"
        :y="square.y - 0.5"
        width="1"
        height="1"
        fill="var(--color-accent)"
        opacity="0.22"
      />
    </template>
    <text
      v-for="(file, index) in FILES"
      :key="file"
      :x="index + 0.94"
      y="7.94"
      text-anchor="end"
      font-size="0.2"
      font-family="JetBrains Mono, monospace"
      :fill="index % 2 === 0 ? 'var(--color-board-light)' : 'var(--color-board-dark)'"
    >
      {{ file }}
    </text>
    <text
      v-for="rank in 8"
      :key="`r${rank}`"
      x="0.06"
      :y="rank - 0.76"
      font-size="0.2"
      font-family="JetBrains Mono, monospace"
      :fill="rank % 2 === 0 ? 'var(--color-board-light)' : 'var(--color-board-dark)'"
    >
      {{ 9 - rank }}
    </text>
    <image v-for="piece in pieces" :key="piece.key" :href="piece.src" :x="piece.x" :y="piece.y" width="1" height="1" />
    <line
      v-if="move"
      :x1="move.from.x"
      :y1="move.from.y"
      :x2="move.end.x"
      :y2="move.end.y"
      stroke="var(--color-accent)"
      stroke-width="0.16"
      stroke-linecap="round"
      opacity="0.9"
      marker-end="url(#arrow-head)"
    />
  </svg>
</template>
