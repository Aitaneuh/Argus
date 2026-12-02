<script setup lang="ts">
import CodeBlock from '@/components/CodeBlock.vue'
import PageHeader from '@/components/PageHeader.vue'
import { DELTA_URL, REPO_URL } from '@/config'
import { LATEST } from '@/data/versions'

const CREDITS = [
  { name: 'chess-library', by: 'Disservin', what: 'legal move generation', url: 'https://github.com/Disservin/chess-library' },
  { name: 'Fathom', by: 'jdart1', what: 'Syzygy tablebase probing', url: 'https://github.com/jdart1/Fathom' },
  { name: 'STS-Rating', by: 'fsmosca', what: 'the Strategic Test Suite and its Elo formula', url: 'https://github.com/fsmosca/STS-Rating' },
  { name: 'PeSTO', by: 'Ronald Friederich', what: 'the piece-square table values', url: 'https://www.chessprogramming.org/PeSTO%27s_Evaluation_Function' },
  { name: 'GM 2001', by: '', what: 'the Polyglot opening book', url: '' },
  { name: 'cburnett pieces', by: 'Colin M. L. Burnett', what: 'the pieces on this site (CC BY-SA 3.0)', url: 'https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces' },
]

const year = LATEST.release ? new Date(LATEST.release.publishedAt).getUTCFullYear() : new Date().getUTCFullYear()
const BIBTEX = `@software{argus,
  author  = {Aitaneuh},
  title   = {Argus: an open source UCI chess engine},
  version = {${LATEST.tag}},
  year    = {${year}},
  url     = {${REPO_URL}},
  license = {MIT}
}`
</script>

<template>
  <PageHeader eyebrow="About" title="A hundred eyes on the board">
    In Greek myth, Argus Panoptes was a giant with a hundred eyes, some of them always open, so
    nothing escaped him. A chess engine does the same: it keeps looking, move after move, deeper and
    deeper, until it has to answer.
  </PageHeader>

  <div class="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
    <div class="grid gap-12 lg:grid-cols-2">
      <section aria-labelledby="project">
        <h2 id="project" class="text-2xl sm:text-3xl"><span class="secnum">1</span>The project</h2>
        <div class="prose-argus max-w-prose">
          <p>
            Argus is written by Aitaneuh, from scratch, in C++17. The goal is to understand how a
            strong engine works by building one: start with an engine that plays random moves, add one
            technique at a time, and measure what each one brings.
          </p>
          <p>
            Every step is a tagged release, so the history of the engine is also a guided tour of
            chess programming. The code is free software under the MIT license; issues and ideas are
            welcome on <a :href="REPO_URL" target="_blank" rel="noopener noreferrer" class="link">GitHub</a>.
          </p>
        </div>
      </section>
      <section aria-labelledby="delta">
        <h2 id="delta" class="text-2xl sm:text-3xl"><span class="secnum">2</span>Argus and Delta</h2>
        <div class="prose-argus max-w-prose">
          <p>
            <a :href="DELTA_URL" class="link">Delta</a> is a free chess analysis site by the same
            author. It runs every version of Argus in the browser so anyone can play it, then analyzes
            the game with Stockfish.
          </p>
          <p>
            Delta also counts the results of those games, anonymously: that is where the results on
            this site come from.
          </p>
        </div>
      </section>
    </div>

    <section class="mt-16" aria-labelledby="credits">
      <h2 id="credits" class="text-2xl sm:text-3xl"><span class="secnum">3</span>Credits</h2>
      <div class="mt-6 overflow-x-auto">
        <table class="table-paper">
          <thead>
            <tr>
              <th>Work</th>
              <th>Author</th>
              <th>Used for</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="credit in CREDITS" :key="credit.name">
              <td>
                <a v-if="credit.url" :href="credit.url" target="_blank" rel="noopener noreferrer" class="link">{{ credit.name }}</a>
                <span v-else>{{ credit.name }}</span>
              </td>
              <td class="text-fg-soft">{{ credit.by || '–' }}</td>
              <td class="text-fg-soft">{{ credit.what }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section id="cite" class="mt-16 scroll-mt-20" aria-labelledby="cite-title">
      <h2 id="cite-title" class="text-2xl sm:text-3xl"><span class="secnum">4</span>Citing Argus</h2>
      <p class="mt-3 max-w-prose leading-relaxed text-fg-soft">
        If Argus is useful in your own work, you can cite it as software:
      </p>
      <div class="mt-6 max-w-2xl">
        <CodeBlock :code="BIBTEX" label="BibTeX" />
      </div>
    </section>
  </div>
</template>
