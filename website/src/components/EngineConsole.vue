<script setup lang="ts">
// The board and a real search by Argus on it, replayed line by line like a chess GUI shows it
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import ChessBoard from './ChessBoard.vue'
import { BEST_MOVE, SEARCH_FEN, SEARCH_LINES } from '@/data/search'

const shown = ref(0)
let timer: number | undefined

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    shown.value = SEARCH_LINES.length
    return
  }
  timer = window.setInterval(() => {
    shown.value++
    if (shown.value >= SEARCH_LINES.length) window.clearInterval(timer)
  }, 320)
})
onBeforeUnmount(() => window.clearInterval(timer))

const lines = computed(() => SEARCH_LINES.slice(0, shown.value))
const done = computed(() => shown.value >= SEARCH_LINES.length)
const current = computed(() => SEARCH_LINES[Math.max(0, shown.value - 1)]!)

// Scores are from the side to move (Black); the bar and the label show White's side
const whiteScore = computed(() => -current.value.cp / 100)
const whiteShare = computed(() => 50 + 50 * (2 / (1 + Math.exp(-0.7 * whiteScore.value)) - 1))
const scoreLabel = computed(
  () => `${whiteScore.value >= 0 ? '+' : ''}${whiteScore.value.toFixed(2)}`,
)
const short = (n: number) =>
  n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}k` : String(n)
</script>

<template>
  <div class="card overflow-hidden shadow-2xl shadow-black/60">
    <!-- Window bar -->
    <div class="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
      <div class="flex items-center gap-1.5" aria-hidden="true">
        <span class="h-2.5 w-2.5 rounded-full bg-line-strong" />
        <span class="h-2.5 w-2.5 rounded-full bg-line-strong" />
        <span class="h-2.5 w-2.5 rounded-full bg-line-strong" />
      </div>
      <p class="truncate font-mono text-xs text-muted">argus_v6 · go movetime 1000</p>
      <span
        class="flex shrink-0 items-center gap-1.5 font-mono text-xs"
        :class="done ? 'text-accent' : 'text-muted'"
      >
        <span class="h-1.5 w-1.5 rounded-full" :class="done ? 'bg-accent' : 'cursor bg-muted'" />
        {{ done ? 'done' : 'thinking' }}
      </span>
    </div>

    <div class="grid sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <!-- Board and evaluation bar -->
      <div class="flex gap-3 border-b border-line p-4 sm:border-r sm:border-b-0">
        <div class="relative w-2 shrink-0 overflow-hidden rounded-full bg-[#202836]" aria-hidden="true">
          <div
            class="absolute inset-x-0 bottom-0 bg-fg transition-[height] duration-300"
            :style="{ height: `${whiteShare}%` }"
          />
        </div>
        <div class="min-w-0 flex-1">
          <div class="overflow-hidden rounded-md">
            <ChessBoard
              :fen="SEARCH_FEN"
              :arrow="done ? BEST_MOVE : current.pv[0]"
              label="Italian Game, Black to move. Argus plays bishop to b6."
            />
          </div>
          <div class="mt-3 flex items-baseline justify-between gap-2 font-mono text-xs">
            <span class="truncate text-muted">Italian Game · Black to move</span>
            <span class="font-semibold text-fg">{{ scoreLabel }}</span>
          </div>
        </div>
      </div>

      <!-- Search output -->
      <div class="flex min-h-[17rem] flex-col p-4 font-mono text-[0.7rem] leading-relaxed sm:text-xs">
        <div class="grid grid-cols-[2.4rem_3.2rem_3.4rem_minmax(0,1fr)] gap-x-2 border-b border-line pb-2 text-muted">
          <span>depth</span><span>score</span><span>nodes</span><span>pv</span>
        </div>
        <ol class="mt-2 flex-1 space-y-1">
          <li
            v-for="line in lines"
            :key="line.depth"
            class="rise grid grid-cols-[2.4rem_3.2rem_3.4rem_minmax(0,1fr)] gap-x-2"
          >
            <span class="text-accent">{{ line.depth }}</span>
            <span class="text-fg">{{ (line.cp / 100).toFixed(2) }}</span>
            <span class="text-fg-soft">{{ short(line.nodes) }}</span>
            <span class="truncate text-muted">{{ line.pv.join(' ') }}</span>
          </li>
        </ol>
        <p class="mt-3 border-t border-line pt-3">
          <template v-if="done">
            <span class="text-muted">bestmove&nbsp;</span>
            <span class="font-semibold text-accent">{{ BEST_MOVE }}</span>
            <span class="text-muted"> · {{ short(current.nps) }} nodes/s</span>
          </template>
          <template v-else>
            <span class="text-muted">searching</span><span class="cursor text-accent">_</span>
          </template>
        </p>
      </div>
    </div>
  </div>
</template>
