import { computed, ref } from 'vue'

export type ThemeMode = 'dark' | 'light'

export const THEME_STORAGE_KEY = 'portfolio-theme'

function readStoredTheme(): ThemeMode {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

function applyThemeToDocument(mode: ThemeMode): void {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (mode === 'light') {
    root.dataset.theme = 'light'
    root.classList.remove('dark')
  } else {
    delete root.dataset.theme
    root.classList.add('dark')
  }
}

function persistTheme(mode: ThemeMode): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode)
  } catch {
    // Ignore storage errors in restricted environments.
  }
}

export function useTheme() {
  const theme = ref<ThemeMode>(typeof window !== 'undefined' ? readStoredTheme() : 'dark')
  applyThemeToDocument(theme.value)

  const isLight = computed(() => theme.value === 'light')

  function setTheme(mode: ThemeMode): void {
    theme.value = mode
    applyThemeToDocument(mode)
    persistTheme(mode)
  }

  function toggleTheme(): void {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  return {
    theme,
    isLight,
    setTheme,
    toggleTheme,
  }
}
