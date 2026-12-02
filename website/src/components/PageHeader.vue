<script setup lang="ts">
// The top of every inner page: a running head, the title and a short introduction
defineProps<{ eyebrow: string; title: string }>()
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 pt-14 sm:px-6 lg:pt-20">
    <p class="eyebrow">{{ eyebrow }}</p>
    <h1 class="mt-3 max-w-3xl text-4xl leading-tight text-balance sm:text-5xl">{{ title }}</h1>
    <div class="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-fg-soft">
      <slot />
    </div>
    <div v-if="$slots.actions" class="mt-8 flex flex-wrap gap-3">
      <slot name="actions" />
    </div>
    <hr class="mt-12 border-line" />
  </section>
</template>
