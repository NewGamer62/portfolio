import { beforeEach, describe, expect, it } from 'vitest'
import { THEME_STORAGE_KEY, useTheme } from '@/composables/useTheme'

describe('useTheme', () => {
  beforeEach(() => {
    window.localStorage.clear()
    delete document.documentElement.dataset.theme
    document.documentElement.classList.add('dark')
  })

  it('defaults to dark theme when storage is empty or invalid', () => {
    const { theme, isLight } = useTheme()

    expect(theme.value).toBe('dark')
    expect(isLight.value).toBe(false)
    expect(document.documentElement.dataset.theme).toBeUndefined()
    expect(document.documentElement.classList.contains('dark')).toBe(true)

    window.localStorage.setItem(THEME_STORAGE_KEY, 'unknown')
    const second = useTheme()
    expect(second.theme.value).toBe('dark')
  })

  it('toggles between dark and light and persists choice in localStorage', () => {
    const { theme, isLight, toggleTheme } = useTheme()

    toggleTheme()
    expect(theme.value).toBe('light')
    expect(isLight.value).toBe(true)
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')

    toggleTheme()
    expect(theme.value).toBe('dark')
    expect(isLight.value).toBe(false)
    expect(document.documentElement.dataset.theme).toBeUndefined()
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
  })

  it('restores light mode when explicitly saved in localStorage', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'light')
    const { theme, isLight } = useTheme()

    expect(theme.value).toBe('light')
    expect(isLight.value).toBe(true)
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })
})
