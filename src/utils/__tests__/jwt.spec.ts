import { describe, expect, it } from 'vitest'
import { bytesToBase64Url } from '@/utils/base64url'
import { decodeJwt } from '@/utils/jwt'

const encode = (value: unknown): string =>
  bytesToBase64Url(new TextEncoder().encode(JSON.stringify(value)))

const token = `${encode({ alg: 'HS256' })}.${encode({ name: 'তালহা' })}.signature`

describe('decodeJwt', () => {
  it('decodes the header and a UTF-8 payload', () => {
    const jwt = decodeJwt(token)

    expect(jwt.header).toEqual({ alg: 'HS256' })
    expect(jwt.payload).toEqual({ name: 'তালহা' })
    expect(jwt.signature).toBe('signature')
  })

  it('accepts a Bearer prefix and stray whitespace', () => {
    expect(decodeJwt(`  Bearer ${token}\n`).header).toEqual({ alg: 'HS256' })
  })

  it.each([
    ['a.b', 'three parts'],
    ['a.b.c.d.e', 'JWE'],
    ['!!!.e30.x', 'header'],
    [`${encode({})}.${encode([1])}.x`, 'payload must be a JSON object'],
  ])('rejects %s', (input, message) => {
    expect(() => decodeJwt(input)).toThrow(message)
  })
})
