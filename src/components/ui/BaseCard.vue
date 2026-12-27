<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <section
    class="flex min-h-96 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white/80 shadow-xl shadow-slate-900/5 backdrop-blur transition focus-within:border-violet-500/60 dark:border-white/10 dark:bg-white/5 dark:shadow-black/30"
  >
    <header
      class="flex min-h-14 items-center justify-between gap-3 border-b border-slate-200 px-5 dark:border-white/10"
    >
      <h2 class="text-sm font-semibold tracking-wide">{{ title }}</h2>
      <slot name="actions" />
    </header>
    <div class="flex flex-1 flex-col p-5">
      <slot />
    </div>
  </section>
</template>
