import { useEffect, useRef, useState } from 'react'
import { useSeasonalTheme } from './SeasonalProvider'

export default function SeasonalIndicator() {
  const {
    activeId,
    activeConfig,
    preferences,
  } = useSeasonalTheme()
  const [isCelebrating, setIsCelebrating] = useState(false)
  const celebrationTimerRef = useRef(null)

  useEffect(() => () => window.clearTimeout(celebrationTimerRef.current), [])

  if (!activeConfig) return null

  const displayName = {
    'Sinhala & Tamil New Year': 'Avurudu',
  }[activeConfig.name] || activeConfig.name

  const actionMessage = activeId === 'birthday'
    ? 'CLICK FOR PARTY EFFECTS'
    : activeId === 'christmas'
      ? 'MERRY CHRISTMAS'
      : 'CELEBRATING TOGETHER'
  const eventMessage = activeId === 'birthday'
    ? 'MY BIRTHDAY · FEBRUARY 3'
    : displayName
  const celebrationMessage = activeId === 'birthday'
    ? 'PARTY MODE BOOSTED'
    : 'SNOWFALL BOOSTED'
  const tickerMessage = `${activeConfig.emoji}  ${eventMessage}  ·  ${isCelebrating ? celebrationMessage : 'NOW CELEBRATING'}  ·  ${actionMessage}`
  const tickerContent = (
    <span className="seasonal-ticker__track" aria-hidden="true">
      {Array.from({ length: 16 }, (_, index) => (
        <span className="seasonal-ticker__message" key={index}>{tickerMessage}</span>
      ))}
    </span>
  )

  if (!['christmas', 'birthday'].includes(activeId)) {
    return (
      <span
        className="seasonal-ticker"
        title={`Now celebrating: ${activeConfig.name}`}
        aria-label={`Now celebrating: ${activeConfig.name}`}
        role="status"
      >
        {tickerContent}
      </span>
    )
  }

  const handleClick = () => {
    if (preferences.animations) {
      if (activeId === 'christmas') {
        window.dispatchEvent(new Event('portfolio-alive-snow-boost'))
      } else {
        window.dispatchEvent(new Event('portfolio-alive-burst'))
      }
      setIsCelebrating(true)
      window.clearTimeout(celebrationTimerRef.current)
      celebrationTimerRef.current = window.setTimeout(() => setIsCelebrating(false), 1600)
    }

  }

  return (
    <button
      type="button"
      className={`seasonal-ticker seasonal-ticker--interactive${isCelebrating ? ' seasonal-ticker--celebrating' : ''}`}
      title={`Now celebrating: ${activeConfig.name}. Click for celebration effects.`}
      aria-label={`${activeConfig.name}. Click for celebration effects.`}
      onClick={handleClick}
    >
      {tickerContent}
    </button>
  )
}
