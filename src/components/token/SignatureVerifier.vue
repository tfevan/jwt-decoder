<script setup lang="ts">
import { computed } from 'vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import { useSignatureVerification } from '@/composables/useSignatureVerification'
import type { DecodedJwt } from '@/types/jwt'

const props = defineProps<{ jwt: DecodedJwt | null }>()

const secret = defineModel<string>('secret', { required: true })
const isBase64 = defineModel<boolean>('isBase64', { required: true })

const isRsa = computed(() => String(props.jwt?.header.alg).startsWith('RS'))
const result = useSignatureVerification(() => props.jwt, secret, isBase64)
</script>

<template>
  <BaseCard title="Verify signature" class="min-h-0!">
    <label for="key" class="mb-2 text-sm text-slate-500">
      {{ isRsa ? 'Public key (PEM)' : 'Secret' }} — never leaves your browser
    </label>
    <textarea
      id="key"
      v-model="secret"
      :rows="isRsa ? 8 : 2"
      spellcheck="false"
      autocomplete="off"
      class="w-full rounded-xl border border-slate-200 bg-transparent p-3 font-mono text-sm outline-none focus:border-violet-500 dark:border-white/10"
    />

    <label v-if="!isRsa" class="mt-3 flex w-fit cursor-pointer items-center gap-2 text-sm">
      <input v-model="isBase64" type="checkbox" class="cursor-pointer accent-violet-500" />
      Secret is Base64 encoded
    </label>

    <p class="mt-3 text-sm font-medium" role="status">
      <span v-if="result.state === 'valid'" class="text-emerald-600 dark:text-emerald-400">
        ✓ Signature verified
      </span>
      <span v-else-if="result.state === 'invalid'" class="text-rose-600 dark:text-rose-400">
        ✕ Invalid signature
      </span>
      <span v-else-if="result.state === 'error'" class="text-amber-600 dark:text-amber-400">
        {{ result.message }}
      </span>
      <span v-else class="text-slate-500">
        Paste a token and its {{ isRsa ? 'public key' : 'secret' }} to verify.
      </span>
    </p>
  </BaseCard>
</template>
