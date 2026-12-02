<script setup lang="ts">
// The top of every inner page: a mono label, the title and a short introduction
defineProps<{ eyebrow: string; title: string }>()
</script>

<template>
  <section class="relative overflow-hidden border-b border-line">
    <div class="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
    <div class="glow pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2" aria-hidden="true" />
    <div class="relative mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:pt-20 lg:pb-14">
      <p class="eyebrow">{{ eyebrow }}</p>
      <h1 class="mt-3 text-4xl font-bold tracking-tight text-balance sm:text-5xl">{{ title }}</h1>
      <div class="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-fg-soft">
        <slot />
      </div>
      <div v-if="$slots.actions" class="mt-8 flex flex-wrap gap-3">
        <slot name="actions" />
      </div>
    </div>
  </section>
</template>
