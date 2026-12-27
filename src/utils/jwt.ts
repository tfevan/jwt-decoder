import type { DecodedJwt, JsonObject } from '@/types/jwt'
import { base64UrlToBytes } from '@/utils/base64url'

/** Remove whitespace and an optional "Bearer" prefix from pasted input. */
export function normalizeToken(input: string): string {
  return input
    .trim()
    .replace(/^Bearer\s+/i, '')
    .replace(/\s+/g, '')
}

function decodeSegment(segment: string, name: string): JsonObject {
  let value: unknown

  try {
    const bytes = base64UrlToBytes(segment)
    value = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes))
  } catch {
    throw new Error(`The ${name} is not valid Base64URL-encoded JSON.`)
  }

  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error(`The ${name} must be a JSON object.`)
  }

  return value as JsonObject
}

export function decodeJwt(input: string): DecodedJwt {
  const parts = normalizeToken(input).split('.')

  if (parts.length === 5) {
    throw new Error('This looks like an encrypted token (JWE), which cannot be decoded here.')
  }

  if (parts.length !== 3) {
    throw new Error('A JWT must have three parts separated by dots.')
  }

  const [header = '', payload = '', signature = ''] = parts

  return {
    header: decodeSegment(header, 'header'),
    payload: decodeSegment(payload, 'payload'),
    signature,
    signingInput: `${header}.${payload}`,
  }
}
