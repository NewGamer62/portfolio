import { beforeEach, describe, expect, it } from 'vitest'
import { gymStations } from '@/acid-fit/data/gymStations'
import { LOCALE_STORAGE_KEY, useLocale } from '@/composables/useLocale'
import { buildAgentReply, getAgentPresets } from '@/data/agent'
import { gymStationsEn, projectsEn, stackEn, timelineEn } from '@/data/i18n/en'
import {
  getGymStations,
  getProfile,
  getProjects,
  getStackCategories,
  getTimelineEntries,
} from '@/data/localized'
import { projects } from '@/data/projects'
import { stackCategories } from '@/data/stack'
import { timelineEntries } from '@/data/timeline'

describe('useLocale and FR/EN data parity', () => {
  beforeEach(() => {
    window.localStorage.clear()
    const { setLocale } = useLocale()
    setLocale('fr')
  })

  it('toggles locale, persists to localStorage and updates document lang', () => {
    const { locale, isEn, toggleLocale } = useLocale()
    expect(locale.value).toBe('fr')
    expect(isEn.value).toBe(false)
    expect(document.documentElement.lang).toBe('fr')

    toggleLocale()
    expect(locale.value).toBe('en')
    expect(isEn.value).toBe(true)
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('en')
    expect(document.documentElement.lang).toBe('en')
  })

  it('switches CV PDF URL between cv_fr.pdf and cv_en.pdf', () => {
    expect(getProfile('fr').cvPdfUrl).toContain('cv_fr.pdf')
    expect(getProfile('en').cvPdfUrl).toContain('cv_en.pdf')
  })

  it('provides English translations for every project, stack category, timeline entry and gym station', () => {
    for (const project of projects) {
      expect(projectsEn[project.slug]).toBeDefined()
    }
    for (const cat of stackCategories) {
      expect(stackEn[cat.id]).toBeDefined()
    }
    for (const entry of timelineEntries) {
      expect(timelineEn[entry.id]).toBeDefined()
    }
    for (const station of gymStations) {
      expect(gymStationsEn[station.id]).toBeDefined()
    }

    expect(getProjects('en')).toHaveLength(projects.length)
    expect(getStackCategories('en')).toHaveLength(stackCategories.length)
    expect(getTimelineEntries('en')).toHaveLength(timelineEntries.length)
    expect(getGymStations('en')).toHaveLength(gymStations.length)
  })

  it('produces English presets and replies for the local IDE agent', () => {
    const enPresets = getAgentPresets('en')
    expect(enPresets).toHaveLength(4)

    const reply = buildAgentReply('internship 2027', 'en')
    expect(reply.content.toLowerCase()).toContain('march 2027')
  })
})
