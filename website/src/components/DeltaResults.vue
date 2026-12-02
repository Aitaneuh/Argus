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
</script>

<template>
  <div>
    <p v-if="!loaded" class="text-sm text-muted">Loading the results from Delta…</p>
    <p v-else-if="failed" class="text-sm text-muted">
      The results from Delta are not available right now.
    </p>
    <p v-else-if="rows.length === 0" class="text-sm text-muted">
      No games finished on Delta yet. Be the first to play one.
    </p>
    <template v-else>
      <div class="overflow-x-auto rounded-xl border border-line bg-card">
        <table class="w-full min-w-[34rem] text-sm" data-testid="delta-results">
          <thead>
            <tr class="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
              <th class="px-4 py-3 font-medium">Version</th>
              <th class="px-4 py-3 text-right font-medium">Games</th>
              <th class="px-4 py-3 text-right font-medium">Won</th>
              <th class="px-4 py-3 text-right font-medium">Drawn</th>
              <th class="px-4 py-3 text-right font-medium">Lost</th>
              <th class="px-4 py-3 font-medium">Argus's score</th>
              <th class="px-4 py-3"><span class="sr-only">Play</span></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row.version" class="border-b border-line last:border-0">
              <td class="px-4 py-3 font-semibold">{{ row.version }}</td>
              <td class="px-4 py-3 text-right font-mono">{{ row.games }}</td>
              <td class="px-4 py-3 text-right font-mono">{{ row.argusWins }}</td>
              <td class="px-4 py-3 text-right font-mono">{{ row.draws }}</td>
              <td class="px-4 py-3 text-right font-mono">{{ row.playerWins }}</td>
              <td class="px-4 py-3">
                <div class="flex items-center gap-3">
                  <div class="h-2 w-24 overflow-hidden rounded-full bg-gold-soft" aria-hidden="true">
                    <div class="h-full rounded-full bg-gold" :style="{ width: percent(row.argusScore) }" />
                  </div>
                  <span class="font-mono font-semibold">{{ percent(row.argusScore) }}</span>
                </div>
              </td>
              <td class="px-4 py-3 text-right">
                <a :href="playUrl(row.version)" class="font-medium text-gold hover:underline">Play</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="mt-3 text-xs text-muted">
        {{ totalGames }} {{ totalGames === 1 ? 'game' : 'games' }} played on Delta. Won, drawn and
        lost are from Argus's side; a draw counts half a point.
      </p>
    </template>
  </div>
</template>
