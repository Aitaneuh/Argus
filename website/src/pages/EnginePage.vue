<script setup lang="ts">
import CodeBlock from '@/components/CodeBlock.vue'
import { REPO_URL } from '@/config'

const SECTIONS = [
  {
    id: 'search',
    title: 'Search',
    intro:
      'Argus looks ahead through the possible moves and replies. It cannot look at everything, so most of the work is deciding what not to look at.',
    points: [
      ['Negamax alpha-beta', 'The core search: once a move is proven worse than one already found, the rest of its replies are skipped.'],
      ['Iterative deepening', 'Searches depth 1, then 2, then 3… until the time runs out, so it always has a move ready and each pass orders the next.'],
      ['Aspiration windows', 'From depth 5, searches a narrow window around the last score and only widens it when the score falls outside.'],
      ['Principal variation search', 'Searches the expected best move fully and the others with a cheap test first.'],
      ['Null move pruning and late move reductions', 'Lets the opponent move twice to spot hopeless positions early, and searches unlikely moves less deep.'],
      ['Quiescence search', 'At the end of the search, keeps playing captures until the position is calm, so it never stops in the middle of an exchange.'],
      ['Static exchange evaluation', 'Works out whether a capture wins material after all the recaptures; losing captures go last.'],
      ['Futility pruning', 'Near the end of the search, skips quiet moves that cannot bring the score back.'],
    ],
  },
  {
    id: 'ordering',
    title: 'Move ordering and memory',
    intro:
      'Alpha-beta prunes the most when the best move is searched first. Argus guesses it from what it already knows.',
    points: [
      ['Transposition table', 'Remembers positions it has already searched, with their score and best move. Its size is the Hash option.'],
      ['MVV-LVA', 'Tries captures of the most valuable pieces with the least valuable attackers first.'],
      ['Killer moves and history', 'Quiet moves that refuted other lines are tried early.'],
    ],
  },
  {
    id: 'evaluation',
    title: 'Evaluation',
    intro:
      'When the search stops, Argus scores the position in centipawns, a hundredth of a pawn, from the side to move.',
    points: [
      ['Tapered piece-square tables', 'Every piece has a value for every square, one table for the middlegame and one for the endgame, blended by how much material is left (PeSTO values).'],
      ['Pawn structure', 'Penalties for doubled and isolated pawns, and a bonus for passed pawns that grows as they advance.'],
      ['Mobility', 'Pieces get a bonus for each square they can reach, not counting squares attacked by enemy pawns.'],
      ['King safety', 'A pawn shield, a penalty for open files next to the king, and a growing penalty when several pieces attack the king zone.'],
    ],
  },
  {
    id: 'knowledge',
    title: 'Knowledge',
    intro: 'Some positions are better looked up than searched.',
    points: [
      ['Opening book', 'The first moves come from GM 2001, a Polyglot book built from grandmaster games, with some variety in the choice.'],
      ['Endgame tablebases', 'With few pieces left, Syzygy tablebases (read with Fathom) give the exact result.'],
      ['Draw rules', 'Repetition, the 50-move rule and insufficient material are recognized during the search.'],
    ],
  },
]

const UCI = `uci
id name Argus
id author Aitaneuh
uciok

isready
readyok

position startpos moves e2e4 e7e5
go movetime 1000
info depth 1 score cp 63 nodes 32 nps 0 time 0 pv g1f3
...
info depth 13 score cp 25 nodes 6900000 nps 7500000 time 920 pv g1f3 b8c6 ...
bestmove g1f3`

const PERFT = [
  [1, '20'],
  [2, '400'],
  [3, '8,902'],
  [4, '197,281'],
  [5, '4,865,609'],
  [6, '119,060,324'],
]
</script>

<template>
  <div class="mx-auto max-w-6xl 2xl:max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
    <div class="grid gap-12 lg:grid-cols-[14rem_1fr]">
      <!-- On this page -->
      <nav class="hidden lg:block" aria-label="On this page">
        <div class="sticky top-24">
          <p class="text-xs font-semibold uppercase tracking-wider text-muted">On this page</p>
          <ul class="mt-4 space-y-2 text-sm">
            <li v-for="section in SECTIONS" :key="section.id">
              <a :href="`#${section.id}`" class="text-ink-soft hover:text-gold">{{ section.title }}</a>
            </li>
            <li><a href="#uci" class="text-ink-soft hover:text-gold">Talking UCI</a></li>
            <li><a href="#testing" class="text-ink-soft hover:text-gold">Testing</a></li>
          </ul>
        </div>
      </nav>

      <div class="min-w-0">
        <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">How Argus works</h1>
        <p class="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Argus is a classical engine: a search that looks ahead, and a hand-written evaluation that
          scores what it finds. No neural network. Legal moves come from Disservin's
          chess-library; everything else is in the
          <a :href="REPO_URL" target="_blank" rel="noopener noreferrer" class="font-medium text-gold hover:underline">source code</a>.
        </p>

        <section v-for="section in SECTIONS" :id="section.id" :key="section.id" class="mt-14 scroll-mt-24">
          <h2 class="text-2xl font-bold tracking-tight">{{ section.title }}</h2>
          <p class="mt-3 max-w-2xl leading-relaxed text-ink-soft">{{ section.intro }}</p>
          <dl class="mt-6 grid gap-4 sm:grid-cols-2">
            <div v-for="[name, text] in section.points" :key="name" class="rounded-xl border border-line bg-card p-5">
              <dt class="font-semibold">{{ name }}</dt>
              <dd class="mt-2 text-sm leading-relaxed text-ink-soft">{{ text }}</dd>
            </div>
          </dl>
        </section>

        <section id="uci" class="mt-14 scroll-mt-24">
          <h2 class="text-2xl font-bold tracking-tight">Talking UCI</h2>
          <div class="prose-argus max-w-2xl">
            <p>
              Argus communicates through the Universal Chess Interface, the text protocol every
              chess GUI understands. You can also type to it directly in a terminal. Plain
              <code>go</code> searches to depth 8, <code>go infinite</code> searches until
              <code>stop</code>, and with a clock (<code>wtime</code>, <code>btime</code>,
              <code>winc</code>, <code>binc</code>, <code>movestogo</code>) it manages its own time.
            </p>
          </div>
          <div class="mt-6 max-w-2xl">
            <CodeBlock :code="UCI" label="A session" />
          </div>
        </section>

        <section id="testing" class="mt-14 scroll-mt-24">
          <h2 class="text-2xl font-bold tracking-tight">Testing</h2>
          <div class="mt-6 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 class="font-semibold">Move generation: perft</h3>
              <p class="mt-2 text-sm leading-relaxed text-ink-soft">
                Perft counts every position reachable to a given depth. The counts from the starting
                position are known exactly, so any bug in move generation shows up as a wrong number.
              </p>
              <table class="mt-4 w-full overflow-hidden rounded-xl border border-line bg-card text-sm">
                <thead>
                  <tr class="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
                    <th class="px-4 py-2 font-medium">Depth</th>
                    <th class="px-4 py-2 text-right font-medium">Positions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="[depth, nodes] in PERFT" :key="depth" class="border-b border-line last:border-0">
                    <td class="px-4 py-2 font-mono">{{ depth }}</td>
                    <td class="px-4 py-2 text-right font-mono">{{ nodes }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div>
              <h3 class="font-semibold">Strength: the Strategic Test Suite</h3>
              <div class="prose-argus text-sm">
                <p>
                  STS is 1500 positions in 15 themes, each with a best move and partial credit for
                  good alternatives. Argus gets 0.2 seconds per position, and its score becomes a
                  rough rating with <code>Elo ≈ 44.523 × score% − 242.85</code>, about ±150.
                </p>
                <p>
                  Each new version is also run side by side with the previous one on the same
                  machine, so a gain is a real gain and not a faster computer.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
