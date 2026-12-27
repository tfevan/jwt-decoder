import type { JsonObject, TokenStatus } from '@/types/jwt'

export const CLAIM_DESCRIPTIONS: Record<string, string> = {
  iss: 'Issuer of the token',
  sub: 'Subject the token is about',
  aud: 'Intended audience',
  exp: 'Expiration time',
  nbf: 'Not valid before',
  iat: 'Issued at',
  jti: 'Unique token ID',
}

export const TIME_CLAIMS = ['exp', 'nbf', 'iat']

/** Convert a NumericDate (seconds) to a Date, or null when it is not one. */
export function toDate(value: unknown): Date | null {
  if (typeof value !== 'number') return null

  const date = new Date(value * 1000)

  return Number.isNaN(date.getTime()) ? null : date
}

export function getTokenStatus(payload: JsonObject, now: number): TokenStatus {
  const expiresAt = toDate(payload.exp)
  const notBefore = toDate(payload.nbf)

  if (expiresAt && now >= expiresAt.getTime()) return 'expired'
  if (notBefore && now < notBefore.getTime()) return 'pending'

  return expiresAt ? 'active' : 'no-expiry'
}

export function formatDuration(milliseconds: number): string {
  const total = Math.floor(Math.abs(milliseconds) / 1000)
  const days = Math.floor(total / 86400)
  const hours = Math.floor((total % 86400) / 3600)
  const minutes = Math.floor((total % 3600) / 60)

  if (days > 0) return `${days}d ${hours}h`
  if (hours > 0) return `${hours}h ${minutes}m`

  return `${minutes}m ${total % 60}s`
}
