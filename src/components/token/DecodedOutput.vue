<script setup lang="ts">
import ClaimsTable from '@/components/token/ClaimsTable.vue'
import DecodedSection from '@/components/token/DecodedSection.vue'
import TokenStatusBadge from '@/components/token/TokenStatusBadge.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import type { DecodedJwt } from '@/types/jwt'

defineProps<{ jwt: DecodedJwt | null; error: string }>()
</script>

<template>
  <BaseCard title="Decoded">
    <div v-if="jwt" class="space-y-5">
      <TokenStatusBadge :payload="jwt.payload" />
      <DecodedSection title="Header" :value="jwt.header" dot-class="bg-rose-500" />
      <DecodedSection title="Payload" :value="jwt.payload" dot-class="bg-violet-500" />
      <ClaimsTable :payload="jwt.payload" />
    </div>

    <div v-else class="flex flex-1 items-center justify-center text-center text-sm">
      <p v-if="error" role="alert" class="text-rose-600 dark:text-rose-400">{{ error }}</p>
      <p v-else class="text-slate-500">The decoded token will appear here.</p>
    </div>
  </BaseCard>
</template>
