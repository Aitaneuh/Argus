<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{ code: string; label?: string }>()
const copied = ref(false)

async function copy() {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch {
    // Clipboard blocked: the text can still be selected by hand
  }
}
</script>

<template>
  <div class="overflow-hidden rounded-xl bg-night text-slate-200">
    <div class="flex items-center justify-between border-b border-white/10 px-4 py-2">
      <span class="text-xs font-medium uppercase tracking-wider text-slate-500">{{ label }}</span>
      <button
        type="button"
        class="cursor-pointer rounded px-2 py-1 text-xs text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
        @click="copy"
      >
        {{ copied ? 'Copied' : 'Copy' }}
      </button>
    </div>
    <pre class="overflow-x-auto p-4 font-mono text-sm leading-relaxed"><code>{{ code }}</code></pre>
  </div>
</template>
