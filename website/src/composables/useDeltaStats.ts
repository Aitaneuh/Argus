/**
 * How each version does against the people who play it on Delta. Delta counts every finished
 * game on its Play Argus page, anonymously, and publishes the totals. Fetched once per visit
 * and shared by every component that shows them.
 */
import { ref } from 'vue'
import { DELTA_URL } from '@/config'

export interface VersionResults {
  version: string
  games: number
  argusWins: number
  draws: number
  playerWins: number
  argusScore: number // Argus's points per game, 0 to 1
  averageMoves: number
}

const results = ref<VersionResults[]>([])
const totalGames = ref(0)
const loaded = ref(false)
const failed = ref(false)
let request: Promise<void> | null = null

async function load() {
  try {
    const response = await fetch(`${DELTA_URL}/api/argus/stats`)
    if (!response.ok) throw new Error(String(response.status))
    const data = (await response.json()) as { versions: VersionResults[]; totalGames: number }
    results.value = data.versions
    totalGames.value = data.totalGames
  } catch {
    failed.value = true
  } finally {
    loaded.value = true
  }
}

export function useDeltaStats() {
  request ??= load()
  return { results, totalGames, loaded, failed }
}
