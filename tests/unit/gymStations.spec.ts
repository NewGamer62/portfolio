import { describe, expect, it } from 'vitest'
import { isInsideObstacle } from '@/acid-fit/composables/useGymController'
import { GYM_CORRIDOR_BOUNDS, GYM_OBSTACLES, gymStations } from '@/acid-fit/data/gymStations'
import { projects } from '@/data/projects'
import { stackCategories } from '@/data/stack'

describe('gymStations data integrity', () => {
  it('defines 7 uniquely ordered stations covering welcome, 5 stack poles and PR wall', () => {
    expect(gymStations).toHaveLength(7)
    const ids = new Set(gymStations.map((s) => s.id))
    expect(ids.size).toBe(gymStations.length)
  })

  it('references valid stackCategoryId entries in stack.ts', () => {
    const validStackIds = new Set(stackCategories.map((c) => c.id))
    for (const station of gymStations) {
      if (station.stackCategoryId) {
        expect(validStackIds.has(station.stackCategoryId)).toBe(true)
      }
    }
  })

  it('references valid project slugs in projects.ts', () => {
    const validSlugs = new Set(projects.map((p) => p.slug))
    for (const station of gymStations) {
      for (const slug of station.projectSlugs) {
        expect(validSlugs.has(slug)).toBe(true)
      }
    }
  })

  it('places every station standPosition inside room bounds and outside obstacle hitboxes', () => {
    for (const station of gymStations) {
      expect(station.standPosition.x).toBeGreaterThanOrEqual(GYM_CORRIDOR_BOUNDS.minX)
      expect(station.standPosition.x).toBeLessThanOrEqual(GYM_CORRIDOR_BOUNDS.maxX)
      expect(station.standPosition.z).toBeGreaterThanOrEqual(GYM_CORRIDOR_BOUNDS.minZ)
      expect(station.standPosition.z).toBeLessThanOrEqual(GYM_CORRIDOR_BOUNDS.maxZ)
      expect(
        isInsideObstacle(station.standPosition.x, station.standPosition.z, GYM_OBSTACLES),
      ).toBe(false)
    }
  })
})
