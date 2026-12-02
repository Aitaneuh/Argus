<script setup lang="ts">
import ArgusLogo from '@/components/ArgusLogo.vue'
import { DELTA_URL, REPO_URL } from '@/config'

const CREDITS = [
  { name: 'chess-library', by: 'Disservin', what: 'legal move generation', url: 'https://github.com/Disservin/chess-library' },
  { name: 'Fathom', by: 'jdart1', what: 'Syzygy tablebase probing', url: 'https://github.com/jdart1/Fathom' },
  { name: 'STS-Rating', by: 'fsmosca', what: 'the Strategic Test Suite and its Elo formula', url: 'https://github.com/fsmosca/STS-Rating' },
  { name: 'PeSTO', by: 'Ronald Friederich', what: 'the piece-square table values', url: 'https://www.chessprogramming.org/PeSTO%27s_Evaluation_Function' },
  { name: 'GM 2001', by: '', what: 'the Polyglot opening book', url: '' },
]
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-20">
    <div class="flex items-center gap-4 text-ink">
      <ArgusLogo :size="56" />
      <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">About Argus</h1>
    </div>

    <section class="prose-argus mt-10 text-lg">
      <h2 class="text-2xl font-bold tracking-tight text-ink">The name</h2>
      <p>
        In Greek myth, Argus Panoptes was a giant with a hundred eyes. Some of them were always
        open, so nothing escaped him. A chess engine does the same thing: it keeps looking at the
        position, move after move, deeper and deeper, until it has to answer.
      </p>

      <h2 class="mt-12 text-2xl font-bold tracking-tight text-ink">The project</h2>
      <p>
        Argus is written by Aitaneuh, from scratch, in C++17. The goal is to understand how a
        strong engine works by building one: start with an engine that plays random moves, add one
        technique at a time, and measure what each one brings. Every step is a tagged release, so
        the history of the engine is also a guided tour of chess programming.
      </p>
      <p>
        The code is free software under the MIT license. Issues and ideas are welcome on
        <a :href="REPO_URL" target="_blank" rel="noopener noreferrer" class="font-medium text-gold hover:underline">GitHub</a>.
      </p>

      <h2 class="mt-12 text-2xl font-bold tracking-tight text-ink">Argus and Delta</h2>
      <p>
        <a :href="DELTA_URL" class="font-medium text-gold hover:underline">Delta</a> is a free chess
        analysis site by the same author. It runs every version of Argus in the browser so anyone
        can play it, and it counts the results of those games, anonymously, for the results shown
        on this site.
      </p>
    </section>

    <section class="mt-12">
      <h2 class="text-2xl font-bold tracking-tight">Built with</h2>
      <ul class="mt-6 divide-y divide-line overflow-hidden rounded-xl border border-line bg-card">
        <li v-for="credit in CREDITS" :key="credit.name" class="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4">
          <span>
            <a v-if="credit.url" :href="credit.url" target="_blank" rel="noopener noreferrer" class="font-semibold hover:text-gold">{{ credit.name }}</a>
            <span v-else class="font-semibold">{{ credit.name }}</span>
            <span v-if="credit.by" class="text-muted"> by {{ credit.by }}</span>
          </span>
          <span class="text-sm text-ink-soft">{{ credit.what }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>
