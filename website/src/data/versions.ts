/**
 * What each version of Argus brought, written from its release notes and the README. The files,
 * dates and links come from GitHub (releases.json, refreshed at every build).
 */
import releases from './releases.json'

export interface Release {
  tag: string
  name: string
  publishedAt: string
  url: string
  assets: { name: string; size: number; url: string }[]
}

export interface Version {
  tag: string
  title: string
  summary: string
  highlights: string[]
  sts: { score: number; elo: number } | null // Strategic Test Suite, native engine
  strength: string // Shown when there is no STS number
  release: Release | null
}

const NOTES: Omit<Version, 'release'>[] = [
  {
    tag: 'v6',
    title: 'Searching smarter',
    summary:
      'Skips hopeless lines and losing captures, which buys one or two extra plies in the same time.',
    highlights: [
      'Static exchange evaluation: losing captures are searched last, and not at all in quiescence',
      'Delta pruning in quiescence search',
      'Futility and reverse futility pruning near the leaves',
      'Aspiration windows from depth 5, a ±25 cp window around the last score',
    ],
    sts: { score: 62.9, elo: 2560 },
    strength: '',
  },
  {
    tag: 'v5',
    title: 'Positional understanding',
    summary: 'Understands pawn structure, piece activity and the safety of its king.',
    highlights: [
      'Penalties for doubled and isolated pawns, a growing bonus for passed pawns',
      'Mobility: a bonus for every square a piece can reach safely',
      'King safety: pawn shield, open files and attacks on the king zone',
    ],
    sts: { score: 59.9, elo: 2420 },
    strength: '',
  },
  {
    tag: 'v4',
    title: 'Thinking with the clock',
    summary:
      'The big jump: a real search with time management, and an evaluation that knows where pieces belong.',
    highlights: [
      'Iterative deepening with time management, go depth, go infinite and stop',
      'Quiescence search, so it never stops in the middle of an exchange',
      'Principal variation search, null move pruning, late move reductions, check extension',
      'Tapered piece-square tables (PeSTO values)',
      'Killer moves and history heuristic, draw detection, mate scores',
    ],
    sts: { score: 57.6, elo: 2320 },
    strength: '',
  },
  {
    tag: 'v3',
    title: 'Opening book and tablebases',
    summary: 'Plays the first moves from a grandmaster book and the last ones from tablebases.',
    highlights: [
      'GM 2001 Polyglot opening book, with varied move choice',
      'Syzygy endgame tablebases through Fathom',
      'The STS script that estimates the rating of each version',
    ],
    sts: { score: 31.1, elo: 1140 },
    strength: '',
  },
  {
    tag: 'v2',
    title: 'Ordering and memory',
    summary: 'Searches the most promising moves first and remembers positions it has seen.',
    highlights: [
      'MVV-LVA capture ordering',
      'Transposition table',
      'Negamax instead of minimax',
    ],
    sts: null,
    strength: 'Beginner',
  },
  {
    tag: 'v1',
    title: 'The first search',
    summary: 'Looks ahead with minimax and alpha-beta pruning, counting material only.',
    highlights: [
      'Minimax search with alpha-beta pruning',
      'Evaluation by piece values',
      'UCI info lines during the search',
    ],
    sts: null,
    strength: 'Beginner',
  },
  {
    tag: 'v0',
    title: 'It plays',
    summary: 'A working UCI engine that plugs into any chess GUI and picks a random legal move.',
    highlights: ['UCI protocol', 'Legal move generation', 'A random move, every time'],
    sts: null,
    strength: 'Random',
  },
]

const byTag = new Map((releases as Release[]).map((release) => [release.tag, release]))

/** Newest first. */
export const VERSIONS: Version[] = NOTES.map((notes) => ({
  ...notes,
  release: byTag.get(notes.tag) ?? null,
}))

export const LATEST = VERSIONS[0]!

/** The engine's own file in a release (the .exe), as opposed to the opening book. */
export const engineAsset = (version: Version) =>
  version.release?.assets.find((asset) => asset.name.endsWith('.exe')) ?? null
export const bookAsset = (version: Version) =>
  version.release?.assets.find((asset) => asset.name.endsWith('.bin')) ?? null

export const formatSize = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
