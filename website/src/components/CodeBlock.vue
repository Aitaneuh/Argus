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
  <div class="card overflow-hidden !bg-surface">
    <div class="flex items-center justify-between border-b border-line px-4 py-1.5">
      <span class="font-mono text-xs text-muted">{{ label }}</span>
      <button
        type="button"
        class="flex min-h-9 cursor-pointer items-center gap-1.5 px-2.5 font-mono text-xs text-fg-soft transition-colors hover:bg-surface-2 hover:text-fg"
        :aria-label="copied ? 'Copied' : 'Copy to clipboard'"
        @click="copy"
      >
        <svg v-if="!copied" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <rect x="9" y="9" width="12" height="12" rx="2" />
          <path d="M5 15V5a2 2 0 0 1 2-2h10" />
        </svg>
        <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
          <path d="m5 12 5 5L20 7" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        {{ copied ? 'Copied' : 'Copy' }}
      </button>
    </div>
    <pre class="overflow-x-auto p-4 font-mono text-[0.8125rem] leading-relaxed text-fg"><code>{{ code }}</code></pre>
  </div>
</template>
