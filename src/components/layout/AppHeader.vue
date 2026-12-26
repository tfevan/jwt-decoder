<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'

const { theme, toggleTheme } = useTheme()
</script>

<template>
  <header class="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
    <a href="/" class="flex items-center gap-2.5 font-semibold">
      <img src="/favicon.svg" alt="" class="size-8" />
      JWT Decoder
    </a>

    <div class="flex items-center gap-2 text-sm">
      <a
        href="https://github.com/tfevan/jwt-decoder"
        target="_blank"
        rel="noopener noreferrer"
        class="rounded-lg px-3 py-2 font-medium transition hover:bg-slate-200/70 dark:hover:bg-white/10"
      >
        GitHub
      </a>
      <button
        type="button"
        class="rounded-lg border border-slate-200 px-3 py-2 font-medium transition hover:bg-slate-200/70 dark:border-white/10 dark:hover:bg-white/10"
        :aria-label="`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`"
        @click="toggleTheme"
      >
        {{ theme === 'dark' ? '☀️ Light' : '🌙 Dark' }}
      </button>
    </div>
  </header>
</template>
