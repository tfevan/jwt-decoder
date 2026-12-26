<script setup lang="ts">
import { ref } from 'vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import HeroSection from '@/components/layout/HeroSection.vue'
import DecodedOutput from '@/components/token/DecodedOutput.vue'
import TokenInput from '@/components/token/TokenInput.vue'

const token = ref('')
</script>

<template>
  <div class="relative isolate flex min-h-screen flex-col">
    <div
      class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_at_top,--theme(--color-violet-500/18%),transparent_70%)]"
      aria-hidden="true"
    />

    <AppHeader />

    <main class="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6">
      <HeroSection />

      <div class="grid gap-6 lg:grid-cols-2">
        <TokenInput v-model="token" />
        <DecodedOutput />
      </div>
    </main>

    <AppFooter />
  </div>
</template>
