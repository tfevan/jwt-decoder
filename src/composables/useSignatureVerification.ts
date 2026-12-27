import { ref, watch, type Ref } from 'vue'
import type { DecodedJwt, VerificationResult } from '@/types/jwt'
import { verifySignature } from '@/utils/verify'

export function useSignatureVerification(
  jwt: () => DecodedJwt | null,
  key: Ref<string>,
  isBase64Secret: Ref<boolean>,
): Ref<VerificationResult> {
  const result = ref<VerificationResult>({ state: 'idle' })

  watch(
    [jwt, key, isBase64Secret],
    async ([decoded, currentKey, isBase64], _previous, onCleanup) => {
      // Ignore a slow verification if the inputs change before it finishes.
      let isStale = false
      onCleanup(() => (isStale = true))

      if (!decoded || !currentKey) {
        result.value = { state: 'idle' }
        return
      }

      let next: VerificationResult

      try {
        const isValid = await verifySignature(decoded, currentKey, isBase64)
        next = { state: isValid ? 'valid' : 'invalid' }
      } catch (error) {
        next = { state: 'error', message: (error as Error).message || 'The key is not valid.' }
      }

      if (!isStale) result.value = next
    },
    { immediate: true },
  )

  return result
}
