import { gymStations } from '@/acid-fit/data/gymStations'
import type { GymStation } from '@/acid-fit/types/gym'
import type { Locale } from '@/composables/useLocale'
import { gymStationsEn, profileEn, projectsEn, stackEn, timelineEn } from '@/data/i18n/en'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { stackCategories } from '@/data/stack'
import { timelineEntries } from '@/data/timeline'
import type { ProfileInfo, ProjectItem, StackCategory, TimelineEntry } from '@/types/portfolio'

export function getProfile(locale: Locale): ProfileInfo {
  if (locale === 'fr') return profile
  return { ...profile, ...profileEn }
}

export function getProjects(locale: Locale): ProjectItem[] {
  if (locale === 'fr') return projects
  return projects.map((project) => {
    const en = projectsEn[project.slug]
    return en ? { ...project, ...en } : project
  })
}

export function getStackCategories(locale: Locale): StackCategory[] {
  if (locale === 'fr') return stackCategories
  return stackCategories.map((cat) => {
    const enCat = stackEn[cat.id]
    if (!enCat) return cat
    return {
      ...cat,
      title: enCat.title,
      description: enCat.description,
      items: cat.items.map((item) => {
        const enItem = enCat.items[item.name]
        return enItem
          ? {
              ...item,
              usage: enItem.usage,
            }
          : item
      }),
    }
  })
}

export function getTimelineEntries(locale: Locale): TimelineEntry[] {
  if (locale === 'fr') return timelineEntries
  return timelineEntries.map((entry) => {
    const en = timelineEn[entry.id]
    return en ? { ...entry, ...en } : entry
  })
}

export function getGymStations(locale: Locale): GymStation[] {
  if (locale === 'fr') return gymStations
  return gymStations.map((station) => {
    const en = gymStationsEn[station.id]
    return en ? { ...station, ...en } : station
  })
}
