<script setup lang="ts">
import { computed } from 'vue'
import { useNow } from '@/composables/useNow'
import type { JsonObject, TokenStatus } from '@/types/jwt'
import { formatDuration, getTokenStatus, toDate } from '@/utils/claims'

const props = defineProps<{ payload: JsonObject }>()

const now = useNow()

const STYLES: Record<TokenStatus, string> = {
  active: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  expired: 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300',
  pending: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  'no-expiry': 'border-slate-500/30 bg-slate-500/10',
}

const status = computed(() => getTokenStatus(props.payload, now.value))

const message = computed(() => {
  const expiresAt = toDate(props.payload.exp)?.getTime() ?? 0
  const notBefore = toDate(props.payload.nbf)?.getTime() ?? 0

  switch (status.value) {
    case 'active':
      return `Active · expires in ${formatDuration(expiresAt - now.value)}`
    case 'expired':
      return `Expired ${formatDuration(now.value - expiresAt)} ago`
    case 'pending':
      return `Not valid yet · starts in ${formatDuration(notBefore - now.value)}`
    default:
      return 'No expiry claim'
  }
})
</script>

<template>
  <p class="rounded-xl border px-4 py-2.5 text-sm font-medium" :class="STYLES[status]">
    {{ message }}
  </p>
</template>
