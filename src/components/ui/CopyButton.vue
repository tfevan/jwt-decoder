<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'
import { useClipboard } from '@/composables/useClipboard'

defineProps<{ text: string; label: string }>()

const { copied, copy } = useClipboard()
</script>

<template>
  <BaseButton :disabled="!text" :aria-label="`Copy ${label}`" @click="copy(text)">
    {{ copied ? 'Copied ✓' : 'Copy' }}
  </BaseButton>
</template>
