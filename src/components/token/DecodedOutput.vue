<script setup lang="ts">
import BaseCard from '@/components/ui/BaseCard.vue'

const parts = [
  { label: 'Header', color: 'bg-rose-500' },
  { label: 'Payload', color: 'bg-violet-500' },
  { label: 'Signature', color: 'bg-cyan-500' },
]
</script>

<template>
  <BaseCard title="Decoded">
    <div class="flex flex-1 flex-col items-center justify-center gap-5 text-center">
      <p class="text-sm text-slate-500">The decoded token will appear here.</p>
      <ul class="flex flex-wrap justify-center gap-4 text-xs font-medium">
        <li v-for="part in parts" :key="part.label" class="flex items-center gap-1.5">
          <span class="size-2 rounded-full" :class="part.color" />
          {{ part.label }}
        </li>
      </ul>
    </div>
  </BaseCard>
</template>
