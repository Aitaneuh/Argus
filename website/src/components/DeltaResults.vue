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
const percent = (value: number) => `${(value * 100).toFixed(1)}`
const share = (part: number, games: number) => `${(part / games) * 100}%`
</script>

<template>
  <div>
    <div v-if="!loaded" class="space-y-2 border-y border-fg py-3" aria-label="Loading the results from Delta">
      <div v-for="n in 3" :key="n" class="h-5 animate-pulse bg-surface-2" />
    </div>
    <p v-else-if="failed" class="border-y border-fg py-3 text-sm text-muted">
      The results from Delta are not available right now.
    </p>
    <p v-else-if="rows.length === 0" class="border-y border-fg py-3 text-sm text-muted">
      No games finished on Delta yet.
    </p>
    <template v-else>
      <div class="overflow-x-auto">
        <table class="table-paper min-w-[36rem]" data-testid="delta-results">
          <thead>
            <tr>
              <th>Version</th>
              <th class="num">Games</th>
              <th class="num">W</th>
              <th class="num">D</th>
              <th class="num">L</th>
              <th>Distribution</th>
              <th class="num">Score %</th>
              <th><span class="sr-only">Play</span></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row.version">
              <td class="font-mono">{{ row.version }}</td>
              <td class="num">{{ row.games }}</td>
              <td class="num">{{ row.argusWins }}</td>
              <td class="num">{{ row.draws }}</td>
              <td class="num">{{ row.playerWins }}</td>
              <td>
                <div
                  class="flex h-2.5 w-28 overflow-hidden border border-fg/60 bg-bg"
                  role="img"
                  :aria-label="`${row.argusWins} won, ${row.draws} drawn, ${row.playerWins} lost`"
                >
                  <div class="bg-accent" :style="{ width: share(row.argusWins, row.games) }" />
                  <div class="bg-accent/35" :style="{ width: share(row.draws, row.games) }" />
                </div>
              </td>
              <td class="num">{{ percent(row.argusScore) }}</td>
              <td class="text-right">
                <a :href="playUrl(row.version)" class="link text-sm">play</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="mt-2 text-xs text-muted">
        n = {{ totalGames }} {{ totalGames === 1 ? 'game' : 'games' }}. W/D/L from Argus's side;
        a draw counts ½. Bar: won (dark), drawn (light), lost (empty).
      </p>
    </template>
  </div>
</template>
