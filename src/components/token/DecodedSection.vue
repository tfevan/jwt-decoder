<script setup lang="ts">
import CopyButton from '@/components/ui/CopyButton.vue'
import JsonView from '@/components/ui/JsonView.vue'
import type { JsonObject } from '@/types/jwt'

defineProps<{ title: string; value: JsonObject; dotClass: string }>()
</script>

<template>
  <div>
    <div class="mb-2 flex items-center justify-between">
      <h3 class="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase">
        <span class="size-2 rounded-full" :class="dotClass" />
        {{ title }}
      </h3>
      <CopyButton :text="JSON.stringify(value, null, 2)" :label="title" />
    </div>
    <div class="rounded-xl bg-slate-100 p-4 dark:bg-black/30">
      <JsonView :value="value" />
    </div>
  </div>
</template>
