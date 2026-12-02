<script setup lang="ts">
// Results of the games people played against each version on Delta
import { computed } from 'vue'
import { useDeltaStats } from '@/composables/useDeltaStats'
import { playUrl } from '@/config'

const props = defineProps<{ limit?: number }>()
const { results, totalGames, loaded, failed } = useDeltaStats()

// Newest version first, like the rest of the site
const rows = computed(() => {
  const sorted = [...results.value].sort(
    (a, b) => Number(b.version.slice(1)) - Number(a.version.slice(1)),
  )
  return props.limit ? sorted.slice(0, props.limit) : sorted
})
const percent = (value: number) => `${Math.round(value * 100)}%`
const share = (part: number, games: number) => `${(part / games) * 100}%`
</script>

<template>
  <div>
    <div v-if="!loaded" class="card space-y-3 p-5" aria-label="Loading the results from Delta">
      <div v-for="n in 3" :key="n" class="h-6 animate-pulse rounded bg-surface-2" />
    </div>
    <p v-else-if="failed" class="card p-5 text-sm text-muted">
      The results from Delta are not available right now.
    </p>
    <p v-else-if="rows.length === 0" class="card p-5 text-sm text-muted">
      No games finished on Delta yet. Be the first to play one.
    </p>
    <template v-else>
      <div class="card overflow-x-auto">
        <table class="w-full min-w-[38rem] text-sm" data-testid="delta-results">
          <thead>
            <tr class="border-b border-line text-left font-mono text-xs text-muted">
              <th class="px-5 py-3 font-normal">version</th>
              <th class="px-5 py-3 text-right font-normal">games</th>
              <th class="px-5 py-3 font-normal">won · drawn · lost</th>
              <th class="px-5 py-3 text-right font-normal">score</th>
              <th class="px-5 py-3"><span class="sr-only">Play</span></th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in rows"
              :key="row.version"
              class="border-b border-line transition-colors last:border-0 hover:bg-surface-2/60"
            >
              <td class="px-5 py-3.5 font-mono font-semibold">{{ row.version }}</td>
              <td class="px-5 py-3.5 text-right font-mono text-fg-soft">{{ row.games }}</td>
              <td class="px-5 py-3.5">
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-2 w-32 overflow-hidden rounded-full bg-surface-2"
                    role="img"
                    :aria-label="`${row.argusWins} won, ${row.draws} drawn, ${row.playerWins} lost`"
                  >
                    <div class="bg-accent" :style="{ width: share(row.argusWins, row.games) }" />
                    <div class="bg-fg-soft/50" :style="{ width: share(row.draws, row.games) }" />
                  </div>
                  <span class="font-mono text-xs text-muted">
                    {{ row.argusWins }} · {{ row.draws }} · {{ row.playerWins }}
                  </span>
                </div>
              </td>
              <td class="px-5 py-3.5 text-right font-mono font-semibold">{{ percent(row.argusScore) }}</td>
              <td class="px-5 py-3.5 text-right">
                <a :href="playUrl(row.version)" class="link text-sm">Play</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
        <span>{{ totalGames }} {{ totalGames === 1 ? 'game' : 'games' }} played on Delta, from Argus's side.</span>
        <span class="flex items-center gap-1.5"><span class="h-2 w-2 rounded-full bg-accent" /> won</span>
        <span class="flex items-center gap-1.5"><span class="h-2 w-2 rounded-full bg-fg-soft/50" /> drawn</span>
        <span class="flex items-center gap-1.5"><span class="h-2 w-2 rounded-full bg-surface-2 ring-1 ring-line-strong" /> lost</span>
        <span>A draw counts half a point.</span>
      </p>
    </template>
  </div>
</template>
