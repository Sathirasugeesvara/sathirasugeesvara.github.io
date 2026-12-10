import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { FESTIVAL_CONFIG } from './eventCalendar'
import { detectActiveEvent } from './eventDetector'

const STORAGE_KEY = 'portfolio-alive-preferences'
const SeasonalContext = createContext(null)

const defaultPreferences = {
  mode: 'automatic',
  festival: 'christmas',
  animations: true,
  sound: false,
}

function readPreferences() {
  try {
    const savedPreferences = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    delete savedPreferences.music
    const preferences = { ...defaultPreferences, ...savedPreferences }
    if (!FESTIVAL_CONFIG[preferences.festival]) {
      preferences.festival = defaultPreferences.festival
    }
    return preferences
  } catch {
    return defaultPreferences
  }
}

export function SeasonalProvider({ children }) {
  const [preferences, setPreferences] = useState(readPreferences)
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
  }, [preferences])

  useEffect(() => {
    const update = () => setNow(new Date())
    const timer = window.setInterval(update, 60 * 1000)
    document.addEventListener('visibilitychange', update)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  const activeId = preferences.mode === 'normal'
    ? null
    : preferences.mode === 'explore'
      ? preferences.festival
      : detectActiveEvent(now)

  const activeConfig = activeId ? FESTIVAL_CONFIG[activeId] : null

  useEffect(() => {
    const root = document.documentElement
    if (!activeConfig) {
      root.removeAttribute('data-season')
      root.style.removeProperty('--season-primary')
      root.style.removeProperty('--season-secondary')
      root.style.removeProperty('--season-glow')
      return
    }

    root.dataset.season = activeId
    root.style.setProperty('--season-primary', activeConfig.colors[0])
    root.style.setProperty('--season-secondary', activeConfig.colors[1])
    root.style.setProperty('--season-glow', activeConfig.colors[2])
  }, [activeId, activeConfig])

  const value = useMemo(() => ({
    preferences,
    setPreferences,
    updatePreferences: (patch) => setPreferences((current) => ({ ...current, ...patch })),
    activeId,
    activeConfig,
  }), [preferences, activeId, activeConfig])

  return <SeasonalContext.Provider value={value}>{children}</SeasonalContext.Provider>
}

export function useSeasonalTheme() {
  const context = useContext(SeasonalContext)
  if (!context) throw new Error('useSeasonalTheme must be used inside SeasonalProvider')
  return context
}
