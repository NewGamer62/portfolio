import { describe, expect, it } from 'vitest'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { stackCategories } from '@/data/stack'
import { timelineEntries } from '@/data/timeline'

describe('Portfolio data integrity', () => {
  it('contains exactly 8 featured projects and 2 complementary projects', () => {
    const featured = projects.filter((p) => p.featured)
    const complementary = projects.filter((p) => !p.featured)

    expect(featured).toHaveLength(8)
    expect(complementary).toHaveLength(2)
  })

  it('has unique project ids and slugs', () => {
    const ids = new Set(projects.map((p) => p.id))
    const slugs = new Set(projects.map((p) => p.slug))

    expect(ids.size).toBe(projects.length)
    expect(slugs.size).toBe(projects.length)
  })

  it('validates external urls and non-empty project metadata', () => {
    for (const project of projects) {
      expect(project.title.trim().length).toBeGreaterThan(0)
      expect(project.summary.trim().length).toBeGreaterThan(20)
      expect(project.stack.length).toBeGreaterThanOrEqual(3)
      expect(project.highlights.length).toBeGreaterThanOrEqual(2)

      for (const url of [project.repoUrl, project.liveUrl, project.docsUrl]) {
        if (url) {
          expect(url.startsWith('https://')).toBe(true)
        }
      }
    }
  })

  it('has 5 stack categories and non-empty timeline entries', () => {
    expect(stackCategories).toHaveLength(5)
    for (const category of stackCategories) {
      expect(category.items.length).toBeGreaterThanOrEqual(4)
    }
    expect(timelineEntries.length).toBeGreaterThanOrEqual(4)
  })

  it('contains no personal phone numbers or WordPress credentials', () => {
    const serialized = JSON.stringify({ profile, projects, stackCategories, timelineEntries })

    expect(serialized).not.toMatch(/07\s*71\s*16\s*11\s*96/)
    expect(serialized).not.toContain('RSJy')
    expect(serialized).not.toContain('qOHd')
    expect(profile.email).toBe('noagaillard0210@gmail.com')
  })
})
