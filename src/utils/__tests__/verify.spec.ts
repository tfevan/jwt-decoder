import { describe, expect, it } from 'vitest'
import { bytesToBase64Url } from '@/utils/base64url'
import { decodeJwt } from '@/utils/jwt'
import { createSampleToken, SAMPLE_SECRET } from '@/utils/sample'
import { verifySignature } from '@/utils/verify'

const encode = (value: object): string =>
  bytesToBase64Url(new TextEncoder().encode(JSON.stringify(value)))

async function createRsaToken(): Promise<{ token: string; pem: string }> {
  const { publicKey, privateKey } = await crypto.subtle.generateKey(
    {
      name: 'RSASSA-PKCS1-v1_5',
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: 'SHA-256',
    },
    true,
    ['sign', 'verify'],
  )
  const input = `${encode({ alg: 'RS256' })}.${encode({ sub: '1' })}`
  const signature = await crypto.subtle.sign(
    'RSASSA-PKCS1-v1_5',
    privateKey,
    new TextEncoder().encode(input),
  )
  const spki = new Uint8Array(await crypto.subtle.exportKey('spki', publicKey))
  const body = btoa(String.fromCharCode(...spki))

  return {
    token: `${input}.${bytesToBase64Url(new Uint8Array(signature))}`,
    pem: `-----BEGIN PUBLIC KEY-----\n${body}\n-----END PUBLIC KEY-----`,
  }
}

describe('verifySignature', () => {
  it('verifies an HS256 token only with the right secret', async () => {
    const jwt = decodeJwt(await createSampleToken())

    await expect(verifySignature(jwt, SAMPLE_SECRET, false)).resolves.toBe(true)
    await expect(verifySignature(jwt, 'wrong-secret', false)).resolves.toBe(false)
  })

  it('verifies an RS256 token with a PEM public key', async () => {
    const { token, pem } = await createRsaToken()

    await expect(verifySignature(decodeJwt(token), pem, false)).resolves.toBe(true)
  })

  it('rejects unsigned tokens', async () => {
    const jwt = decodeJwt(`${encode({ alg: 'none' })}.${encode({})}.`)

    await expect(verifySignature(jwt, 'secret', false)).rejects.toThrow('not supported')
  })
})
