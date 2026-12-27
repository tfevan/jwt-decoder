import { bytesToBase64Url } from '@/utils/base64url'

export const SAMPLE_SECRET = 'your-256-bit-secret-for-demo-only'

function encodeJson(value: object): string {
  return bytesToBase64Url(new TextEncoder().encode(JSON.stringify(value)))
}

/** Build a freshly signed HS256 token that expires in one hour. */
export async function createSampleToken(): Promise<string> {
  const now = Math.floor(Date.now() / 1000)
  const header = encodeJson({ alg: 'HS256', typ: 'JWT' })
  const payload = encodeJson({
    iss: 'https://jwt.talhaf.com',
    sub: '1234567890',
    name: 'Talha Faisal',
    role: 'developer',
    iat: now,
    exp: now + 3600,
  })
  const signingInput = `${header}.${payload}`
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(SAMPLE_SECRET),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(signingInput))

  return `${signingInput}.${bytesToBase64Url(new Uint8Array(signature))}`
}
