import { useCallback, useEffect, useState } from 'react'
import type { Theme } from '../types'

export const THEME_STORAGE_KEY = 'klipstash-theme'

function readInitialTheme(): Theme {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme')
    if (attr === 'light' || attr === 'dark') {
      return attr
    }
  }
  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
      if (saved === 'light' || saved === 'dark') {
        return saved
      }
    } catch {
      // Ignore storage access errors in private browsing modes.
    }
  }
  return 'dark'
}

export interface UseThemeResult {
  theme: Theme
  setTheme: (next: Theme) => void
  toggleTheme: () => void
}

/** Manages the page-wide Studio Reading dark/light theme with localStorage persistence. */
export function useTheme(): UseThemeResult {
  const [theme, setThemeState] = useState<Theme>(readInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage quota or restricted-mode errors.
    }
  }, [theme])

  const setTheme = useCallback((next: Theme): void => {
    setThemeState(next)
  }, [])

  const toggleTheme = useCallback((): void => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  return { theme, setTheme, toggleTheme }
}
