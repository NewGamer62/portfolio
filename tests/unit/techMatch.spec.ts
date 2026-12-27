import { describe, expect, it } from 'vitest'
import { matchesTechTag } from '@/utils/techMatch'

describe('matchesTechTag', () => {
  it('matches Go against Go (Golang) without matching MongoDB', () => {
    expect(matchesTechTag('Go (Golang)', 'Go')).toBe(true)
    expect(matchesTechTag('Go', 'go')).toBe(true)
    expect(matchesTechTag('MongoDB', 'Go')).toBe(false)
  })

  it('matches multi-word and punctuated technology names accurately', () => {
    expect(matchesTechTag('Docker Compose', 'Docker')).toBe(true)
    expect(matchesTechTag('C# / .NET 10', '.NET 10')).toBe(true)
    expect(matchesTechTag('Python 3.12', 'Python')).toBe(true)
    expect(matchesTechTag('Next.js 14', 'Next.js')).toBe(true)
  })
})
