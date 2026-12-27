<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import CopyButton from '@/components/ui/CopyButton.vue'

const token = defineModel<string>({ required: true })

defineEmits<{ sample: [] }>()

const COLORS = ['text-rose-500', 'text-violet-500', 'text-cyan-500']

// Keep the dots attached so the highlighted text matches the textarea exactly.
const segments = computed(() => token.value.split(/(?<=\.)/))
</script>

<template>
  <BaseCard title="Encoded token">
    <template #actions>
      <div class="flex gap-1">
        <BaseButton @click="$emit('sample')">Sample</BaseButton>
        <CopyButton :text="token" label="token" />
        <BaseButton :disabled="!token" @click="token = ''">Clear</BaseButton>
      </div>
    </template>

    <div class="max-h-[32rem] flex-1 overflow-y-auto">
      <div class="grid min-h-full font-mono text-sm leading-relaxed break-all">
        <pre
          class="pointer-events-none [grid-area:1/1] font-[inherit] whitespace-pre-wrap"
          aria-hidden="true"
        ><span v-for="(segment, index) in segments" :key="index" :class="COLORS[Math.min(index, 2)]">{{ segment }}</span>&#8203;</pre>
        <textarea
          v-model="token"
          aria-label="Encoded JWT"
          placeholder="Paste your JWT here…"
          spellcheck="false"
          autocomplete="off"
          class="resize-none overflow-hidden bg-transparent break-all text-transparent caret-slate-900 outline-none [grid-area:1/1] placeholder:text-slate-400 dark:caret-white"
        />
      </div>
    </div>
  </BaseCard>
</template>
