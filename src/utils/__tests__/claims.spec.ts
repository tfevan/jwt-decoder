import { describe, expect, it } from 'vitest'
import { formatDuration, getTokenStatus, toDate } from '@/utils/claims'

const NOW = 1_000_000

describe('claims', () => {
  it.each([
    [{ exp: 999 }, 'expired'],
    [{ exp: 2000 }, 'active'],
    [{ nbf: 2000 }, 'pending'],
    [{}, 'no-expiry'],
  ])('reports the status of %o', (payload, status) => {
    expect(getTokenStatus(payload, NOW)).toBe(status)
  })

  it('ignores non-numeric and out-of-range dates', () => {
    expect(toDate('123')).toBeNull()
    expect(toDate(1e20)).toBeNull()
  })

  it('formats durations', () => {
    expect(formatDuration(90_000)).toBe('1m 30s')
    expect(formatDuration(3_660_000)).toBe('1h 1m')
    expect(formatDuration(90_000_000)).toBe('1d 1h')
  })
})
