<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="px-4 py-8 text-center text-sm text-slate-500">
    © {{ year }} Built by
    <a
      href="https://github.com/tfevan"
      target="_blank"
      rel="noopener noreferrer"
      class="font-medium text-slate-700 hover:underline dark:text-slate-300"
    >
      Talha Faisal
    </a>
  </footer>
</template>
