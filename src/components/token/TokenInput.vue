<script setup lang="ts">
import BaseCard from '@/components/ui/BaseCard.vue'

const token = defineModel<string>({ required: true })
</script>

<template>
  <BaseCard title="Encoded token">
    <template #actions>
      <button
        type="button"
        class="rounded-lg px-3 py-1.5 text-sm font-medium transition hover:bg-slate-200/70 disabled:opacity-40 disabled:hover:bg-transparent dark:hover:bg-white/10"
        :disabled="!token"
        @click="token = ''"
      >
        Clear
      </button>
    </template>

    <textarea
      v-model="token"
      aria-label="Encoded JWT"
      placeholder="Paste your JWT here…"
      spellcheck="false"
      autocomplete="off"
      class="w-full flex-1 resize-none bg-transparent font-mono text-sm leading-relaxed break-all outline-none placeholder:text-slate-400"
    />
  </BaseCard>
</template>
