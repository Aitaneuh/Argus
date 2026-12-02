<script setup lang="ts">
import CodeBlock from '@/components/CodeBlock.vue'
import PageHeader from '@/components/PageHeader.vue'
import { REPO_URL } from '@/config'
import { SEARCH_LINES } from '@/data/search'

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

const TOC = [...SECTIONS.map(({ id, title }) => ({ id, title })), { id: 'uci', title: 'Talking UCI' }, { id: 'testing', title: 'Testing' }]

// A real session with Argus v6 on the Italian Game position from the home page
const info = (line: (typeof SEARCH_LINES)[number]) =>
  `info depth ${line.depth} score cp ${line.cp} nodes ${line.nodes} nps ${line.nps} time ${line.time} pv ${line.pv.join(' ')}`
const UCI = [
  'uci',
  'id name Argus',
  'id author Aitaneuh',
  '...',
  'uciok',
  'position fen r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq - 0 5',
  'go movetime 1000',
  info(SEARCH_LINES[0]!),
  '...',
  ...SEARCH_LINES.slice(-2).map(info),
  'bestmove c5b6',
].join('\n')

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
  <PageHeader eyebrow="Method" title="How Argus chooses a move">
    A classical engine: a search that looks ahead, and a hand-written evaluation that scores what it
    finds. No neural network. Legal moves come from Disservin's chess-library; everything else is in
    the <a :href="REPO_URL" target="_blank" rel="noopener noreferrer" class="link">source code</a>.
  </PageHeader>

  <div class="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
    <div class="grid gap-12 lg:grid-cols-[13rem_minmax(0,1fr)]">
      <nav class="hidden lg:block" aria-label="On this page">
        <div class="sticky top-24">
          <p class="eyebrow">Contents</p>
          <ul class="mt-4 space-y-1 border-l border-line">
            <li v-for="(item, index) in TOC" :key="item.id">
              <a
                :href="`#${item.id}`"
                class="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-fg-soft transition-colors hover:border-fg hover:text-fg"
                ><span class="mr-2 font-mono text-xs text-muted">{{ index + 1 }}</span>{{ item.title }}</a
              >
            </li>
          </ul>
        </div>
      </nav>

      <div class="min-w-0 space-y-16">
        <section v-for="(section, index) in SECTIONS" :id="section.id" :key="section.id" class="scroll-mt-24">
          <h2 class="text-2xl sm:text-3xl"><span class="secnum">{{ index + 1 }}</span>{{ section.title }}</h2>
          <p class="mt-3 max-w-prose leading-relaxed text-fg-soft">{{ section.intro }}</p>
          <dl class="mt-6 border-t border-fg">
            <div
              v-for="([name, text], point) in section.points"
              :key="name"
              class="grid gap-1 border-b border-line py-3.5 sm:grid-cols-[3rem_15rem_minmax(0,1fr)] sm:gap-4"
            >
              <span class="hidden font-mono text-xs leading-6 text-muted sm:block" aria-hidden="true">{{ index + 1 }}.{{ point + 1 }}</span>
              <dt class="font-semibold leading-6">{{ name }}</dt>
              <dd class="leading-relaxed text-fg-soft">{{ text }}</dd>
            </div>
          </dl>
        </section>

        <section id="uci" class="scroll-mt-24">
          <h2 class="text-2xl sm:text-3xl"><span class="secnum">5</span>Talking UCI</h2>
          <div class="prose-argus max-w-2xl">
            <p>
              Argus communicates through the Universal Chess Interface, the text protocol every chess
              GUI understands, and you can type to it directly in a terminal. Plain
              <code>go</code> searches to depth 8, <code>go infinite</code> searches until
              <code>stop</code>, and with a clock (<code>wtime</code>, <code>btime</code>,
              <code>winc</code>, <code>binc</code>, <code>movestogo</code>) it manages its own time.
              This is a real session with v6:
            </p>
          </div>
          <figure class="mt-6">
            <CodeBlock :code="UCI" label="argus_v6_x64.exe" />
            <figcaption class="caption mt-3">
              <b>Listing 1.</b> A UCI session with Argus v6 on the position of Figure 1 (home page).
              Lines sent to the engine and its replies, shortened.
            </figcaption>
          </figure>
        </section>

        <section id="testing" class="scroll-mt-24">
          <h2 class="text-2xl sm:text-3xl"><span class="secnum">6</span>Testing</h2>
          <div class="mt-6 grid gap-12 lg:grid-cols-2">
            <div>
              <h3 class="text-lg"><span class="secnum">6.1</span>Move generation: perft</h3>
              <p class="mt-2 text-sm leading-relaxed text-fg-soft">
                Perft counts every position reachable to a given depth. The counts from the starting
                position are known exactly, so any bug in move generation shows up as a wrong number.
              </p>
              <table class="table-paper mt-5">
                <caption class="caption mb-3 text-left"><b>Table 1.</b> Perft from the starting position.</caption>
                <thead>
                  <tr>
                    <th>Depth</th>
                    <th class="num">Positions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="[depth, nodes] in PERFT" :key="depth">
                    <td class="font-mono">{{ depth }}</td>
                    <td class="num">{{ nodes }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div>
              <h3 class="text-lg"><span class="secnum">6.2</span>Strength: the Strategic Test Suite</h3>
              <div class="prose-argus text-sm">
                <p>
                  STS is 1500 positions in 15 themes, each with a best move and partial credit for good
                  alternatives. Argus gets 0.2 seconds per position, and its score becomes a rough
                  rating with <code>Elo ≈ 44.523 × score% − 242.85</code>, about ±150.
                </p>
                <p>
                  Each new version is also run side by side with the previous one on the same machine,
                  so a gain is a real gain and not a faster computer.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
