<script setup lang="ts">
import PageHeader from '@/components/PageHeader.vue'
import { DELTA_URL, REPO_URL } from '@/config'

const CREDITS = [
  { name: 'chess-library', by: 'Disservin', what: 'legal move generation', url: 'https://github.com/Disservin/chess-library' },
  { name: 'Fathom', by: 'jdart1', what: 'Syzygy tablebase probing', url: 'https://github.com/jdart1/Fathom' },
  { name: 'STS-Rating', by: 'fsmosca', what: 'the Strategic Test Suite and its Elo formula', url: 'https://github.com/fsmosca/STS-Rating' },
  { name: 'PeSTO', by: 'Ronald Friederich', what: 'the piece-square table values', url: 'https://www.chessprogramming.org/PeSTO%27s_Evaluation_Function' },
  { name: 'GM 2001', by: '', what: 'the Polyglot opening book', url: '' },
  { name: 'cburnett pieces', by: 'Colin M. L. Burnett', what: 'the pieces on this site (CC BY-SA 3.0)', url: 'https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces' },
]
</script>

<template>
  <PageHeader eyebrow="About" title="A hundred eyes on the board">
    In Greek myth, Argus Panoptes was a giant with a hundred eyes, some of them always open, so
    nothing escaped him. A chess engine does the same: it keeps looking, move after move, deeper and
    deeper, until it has to answer.
  </PageHeader>

  <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
    <div class="grid gap-6 lg:grid-cols-2">
      <section class="card p-6 sm:p-8">
        <p class="eyebrow">The project</p>
        <h2 class="mt-3 text-2xl font-bold tracking-tight">Built to understand</h2>
        <div class="prose-argus">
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
      <section class="card p-6 sm:p-8">
        <p class="eyebrow">Argus and Delta</p>
        <h2 class="mt-3 text-2xl font-bold tracking-tight">Play it, then study it</h2>
        <div class="prose-argus">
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

    <section class="mt-16">
      <p class="eyebrow">Credits</p>
      <h2 class="mt-3 text-2xl font-bold tracking-tight">Built with</h2>
      <ul class="card mt-8 divide-y divide-line overflow-hidden">
        <li v-for="credit in CREDITS" :key="credit.name" class="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4">
          <span>
            <a v-if="credit.url" :href="credit.url" target="_blank" rel="noopener noreferrer" class="font-semibold transition-colors hover:text-accent">{{ credit.name }}</a>
            <span v-else class="font-semibold">{{ credit.name }}</span>
            <span v-if="credit.by" class="text-muted"> by {{ credit.by }}</span>
          </span>
          <span class="text-sm text-fg-soft">{{ credit.what }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>
