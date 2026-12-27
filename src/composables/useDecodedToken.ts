import { computed, type ComputedRef, type Ref } from 'vue'
import type { DecodedJwt } from '@/types/jwt'
import { decodeJwt } from '@/utils/jwt'

interface DecodeState {
  jwt: DecodedJwt | null
  error: string
}

export function useDecodedToken(token: Ref<string>): ComputedRef<DecodeState> {
  return computed(() => {
    if (!token.value.trim()) return { jwt: null, error: '' }

    try {
      return { jwt: decodeJwt(token.value), error: '' }
    } catch (error) {
      return { jwt: null, error: (error as Error).message }
    }
  })
}
