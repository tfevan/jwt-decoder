import type { DecodedJwt } from '@/types/jwt'
import { base64UrlToBytes } from '@/utils/base64url'

const HASHES: Record<string, string> = { '256': 'SHA-256', '384': 'SHA-384', '512': 'SHA-512' }

export const SUPPORTED_ALGORITHMS = ['HS256', 'HS384', 'HS512', 'RS256', 'RS384', 'RS512']

function pemToBytes(pem: string): Uint8Array<ArrayBuffer> {
  if (!pem.includes('-----BEGIN PUBLIC KEY-----')) {
    throw new Error('Paste a PEM public key starting with "-----BEGIN PUBLIC KEY-----".')
  }

  return base64UrlToBytes(pem.replace(/-----[^-]+-----|\s/g, ''))
}

export async function verifySignature(
  jwt: DecodedJwt,
  key: string,
  isBase64Secret: boolean,
): Promise<boolean> {
  const algorithm = String(jwt.header.alg)

  if (!SUPPORTED_ALGORITHMS.includes(algorithm)) {
    throw new Error(`Verification is not supported for the "${algorithm}" algorithm.`)
  }

  const hash = HASHES[algorithm.slice(2)]!
  const data = new TextEncoder().encode(jwt.signingInput)
  const signature = base64UrlToBytes(jwt.signature)

  if (algorithm.startsWith('HS')) {
    const secret = isBase64Secret ? base64UrlToBytes(key.trim()) : new TextEncoder().encode(key)
    const hmacKey = await crypto.subtle.importKey('raw', secret, { name: 'HMAC', hash }, false, [
      'verify',
    ])

    return crypto.subtle.verify('HMAC', hmacKey, signature, data)
  }

  const publicKey = await crypto.subtle.importKey(
    'spki',
    pemToBytes(key),
    { name: 'RSASSA-PKCS1-v1_5', hash },
    false,
    ['verify'],
  )

  return crypto.subtle.verify('RSASSA-PKCS1-v1_5', publicKey, signature, data)
}
