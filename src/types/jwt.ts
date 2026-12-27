export type JsonObject = Record<string, unknown>

export interface DecodedJwt {
  header: JsonObject
  payload: JsonObject
  signature: string
  signingInput: string
}

export type TokenStatus = 'active' | 'expired' | 'pending' | 'no-expiry'

export type VerificationResult =
  | { state: 'idle' }
  | { state: 'valid' }
  | { state: 'invalid' }
  | { state: 'error'; message: string }
