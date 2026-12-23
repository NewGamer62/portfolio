import { computed, ref } from 'vue'

export type Locale = 'fr' | 'en'

export const LOCALE_STORAGE_KEY = 'portfolio-locale'

function readStoredLocale(): Locale {
  if (typeof window === 'undefined') return 'fr'
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    if (stored === 'en' || stored === 'fr') return stored
  } catch {
    // Ignore storage errors in restricted environments.
  }
  return 'fr'
}

function applyLocaleToDocument(loc: Locale): void {
  if (typeof document === 'undefined') return
  document.documentElement.lang = loc
}

function persistLocale(loc: Locale): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, loc)
  } catch {
    // Ignore storage errors in restricted environments.
  }
}

const sharedLocale = ref<Locale>(readStoredLocale())
applyLocaleToDocument(sharedLocale.value)

export function useLocale() {
  const isEn = computed(() => sharedLocale.value === 'en')

  function setLocale(next: Locale): void {
    sharedLocale.value = next
    applyLocaleToDocument(next)
    persistLocale(next)
  }

  function toggleLocale(): void {
    setLocale(sharedLocale.value === 'fr' ? 'en' : 'fr')
  }

  function t(fr: string, en: string): string {
    return sharedLocale.value === 'en' ? en : fr
  }

  return {
    locale: sharedLocale,
    isEn,
    setLocale,
    toggleLocale,
    t,
  }
}
