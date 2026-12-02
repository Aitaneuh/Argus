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
  <div class="card">
    <!-- Command line -->
    <div class="flex items-center justify-between gap-3 border-b border-line px-4 py-2 font-mono text-xs">
      <p class="truncate text-muted">&gt; go movetime 1000</p>
      <span class="shrink-0" :class="done ? 'text-fg' : 'text-muted'">
        {{ done ? 'done' : 'searching' }}<span v-if="!done" class="cursor">_</span>
      </span>
    </div>

    <div class="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <!-- Board and evaluation bar -->
      <div class="flex gap-3 border-b border-line p-4 sm:border-r sm:border-b-0">
        <div class="relative w-1.5 shrink-0 overflow-hidden bg-[#1a1a1f] ring-1 ring-line" aria-hidden="true">
          <div
            class="absolute inset-x-0 bottom-0 bg-[#f2f0ea] transition-[height] duration-300"
            :style="{ height: `${whiteShare}%` }"
          />
        </div>
        <div class="min-w-0 flex-1">
          <ChessBoard
            :fen="SEARCH_FEN"
            :arrow="done ? BEST_MOVE : current.pv[0]"
            label="Italian Game, Black to move. Argus plays bishop to b6."
          />
          <div class="mt-2 flex items-baseline justify-between gap-2 font-mono text-xs">
            <span class="truncate text-muted">eval (White)</span>
            <span class="text-fg">{{ scoreLabel }}</span>
          </div>
        </div>
      </div>

      <!-- Search output -->
      <div class="flex min-h-[17rem] flex-col p-4 font-mono text-[0.7rem] leading-relaxed sm:text-xs">
        <div class="grid grid-cols-[2.4rem_3.2rem_3.4rem_minmax(0,1fr)] gap-x-2 border-b border-fg pb-1.5 text-fg">
          <span>depth</span><span class="text-right">cp</span><span class="text-right">nodes</span><span>pv</span>
        </div>
        <ol class="mt-1.5 flex-1 space-y-0.5">
          <li
            v-for="line in lines"
            :key="line.depth"
            class="rise grid grid-cols-[2.4rem_3.2rem_3.4rem_minmax(0,1fr)] gap-x-2"
          >
            <span class="text-fg">{{ line.depth }}</span>
            <span class="text-right text-fg">{{ line.cp }}</span>
            <span class="text-right text-fg-soft">{{ short(line.nodes) }}</span>
            <span class="truncate text-muted">{{ line.pv.join(' ') }}</span>
          </li>
        </ol>
        <p class="mt-3 border-t border-line pt-2">
          <template v-if="done">
            <span class="text-muted">bestmove </span>
            <span class="font-semibold text-accent">{{ BEST_MOVE }}</span>
            <span class="text-muted"> · {{ short(current.nps) }} nps</span>
          </template>
          <template v-else>&nbsp;</template>
        </p>
      </div>
    </div>
  </div>
</template>
