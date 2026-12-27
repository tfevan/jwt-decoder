<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ value: object }>()

const PATTERN =
  /("(?:\\.|[^"\\])*"(?=\s*:)|"(?:\\.|[^"\\])*"|-?\d+(?:\.\d+)?(?:e[+-]?\d+)?|true|false|null)/gi

// Split into plain text (even indexes) and values (odd indexes), so no v-html is needed.
const parts = computed(() => JSON.stringify(props.value, null, 2).split(PATTERN))

function colorFor(index: number): string {
  if (index % 2 === 0) return 'text-slate-500'

  const part = parts.value[index] ?? ''

  if (part.startsWith('"')) {
    return parts.value[index + 1]?.trimStart().startsWith(':')
      ? 'text-sky-700 dark:text-sky-300'
      : 'text-emerald-700 dark:text-emerald-300'
  }

  return 'text-amber-700 dark:text-amber-300'
}
</script>

<template>
  <pre
    class="overflow-x-auto font-mono text-sm leading-relaxed"
  ><span v-for="(part, index) in parts" :key="index" :class="colorFor(index)">{{ part }}</span></pre>
</template>
