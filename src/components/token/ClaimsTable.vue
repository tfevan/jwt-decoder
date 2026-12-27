<script setup lang="ts">
import { computed } from 'vue'
import type { JsonObject } from '@/types/jwt'
import { CLAIM_DESCRIPTIONS, TIME_CLAIMS, toDate } from '@/utils/claims'

const props = defineProps<{ payload: JsonObject }>()

const claims = computed(() =>
  Object.entries(props.payload)
    .filter(([name]) => Object.hasOwn(CLAIM_DESCRIPTIONS, name))
    .map(([name, value]) => {
      const date = TIME_CLAIMS.includes(name) ? toDate(value) : null
      const text = typeof value === 'string' ? value : JSON.stringify(value)

      return { name, description: CLAIM_DESCRIPTIONS[name], value: date?.toLocaleString() ?? text }
    }),
)
</script>

<template>
  <dl
    v-if="claims.length"
    class="divide-y divide-slate-200 text-sm dark:divide-white/10"
    aria-label="Standard claims"
  >
    <div v-for="claim in claims" :key="claim.name" class="grid gap-1 py-2.5 sm:grid-cols-2">
      <dt>
        <code class="font-mono font-semibold text-violet-600 dark:text-violet-300">
          {{ claim.name }}
        </code>
        <span class="ml-2 text-slate-500">{{ claim.description }}</span>
      </dt>
      <dd class="font-mono break-all sm:text-right">{{ claim.value }}</dd>
    </div>
  </dl>
</template>
