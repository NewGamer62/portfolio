import { describe, expect, it } from 'vitest'
import { calculateAge } from '@/utils/age'

describe('calculateAge', () => {
  it('returns 19 before birthday in 2026', () => {
    expect(calculateAge('2006-10-02', new Date('2026-10-01T12:00:00Z'))).toBe(19)
  })

  it('returns 20 on exact birthday in 2026', () => {
    expect(calculateAge('2006-10-02', new Date('2026-10-02T12:00:00Z'))).toBe(20)
  })

  it('returns 20 after birthday in December 2026', () => {
    expect(calculateAge('2006-10-02', new Date('2026-12-01T12:00:00Z'))).toBe(20)
  })
})
