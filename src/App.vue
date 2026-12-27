<script setup lang="ts">
import { ref } from 'vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import FaqSection from '@/components/layout/FaqSection.vue'
import HeroSection from '@/components/layout/HeroSection.vue'
import DecodedOutput from '@/components/token/DecodedOutput.vue'
import SignatureVerifier from '@/components/token/SignatureVerifier.vue'
import TokenInput from '@/components/token/TokenInput.vue'
import { useDecodedToken } from '@/composables/useDecodedToken'
import { createSampleToken, SAMPLE_SECRET } from '@/utils/sample'

const token = ref('')
const secret = ref('')
const isBase64 = ref(false)
const decoded = useDecodedToken(token)

async function loadSample(): Promise<void> {
  token.value = await createSampleToken()
  secret.value = SAMPLE_SECRET
  isBase64.value = false
}
</script>

<template>
  <div class="relative isolate flex min-h-screen flex-col">
    <div
      class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_at_top,--theme(--color-violet-500/18%),transparent_70%)]"
      aria-hidden="true"
    />

    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-white"
    >
      Skip to content
    </a>

    <AppHeader />

    <main id="main" class="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6">
      <HeroSection />

      <div class="grid items-start gap-6 lg:grid-cols-2">
        <div class="grid min-w-0 gap-6">
          <TokenInput v-model="token" @sample="loadSample" />
          <SignatureVerifier
            v-model:secret="secret"
            v-model:is-base64="isBase64"
            :jwt="decoded.jwt"
          />
        </div>
        <DecodedOutput class="min-w-0" :jwt="decoded.jwt" :error="decoded.error" />
      </div>

      <FaqSection />
    </main>

    <AppFooter />
  </div>
</template>
