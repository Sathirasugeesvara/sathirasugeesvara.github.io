import { useEffect, useRef, useState } from 'react'
import { LuCalendarDays, LuPartyPopper } from 'react-icons/lu'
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

  const actionMessage = activeId === 'christmas'
    ? 'MERRY CHRISTMAS'
    : 'CELEBRATING TOGETHER'
  const eventMessage = activeId === 'birthday'
    ? 'MY BIRTHDAY · FEBRUARY 3'
    : activeId === 'new-year'
      ? 'NEW YEAR CELEBRATION · JANUARY 1'
      : displayName
  const celebrationMessage = 'SNOWFALL BOOSTED'
  const tickerEmoji = activeId === 'avurudu'
    ? `${activeConfig.emoji} 🍩 🍘 🍚`
    : activeConfig.emoji
  const tickerIcon = activeId === 'new-year'
    ? (
      <span className="seasonal-ticker__new-year-icons">
        <LuPartyPopper aria-hidden="true" />
        <LuCalendarDays aria-hidden="true" />
      </span>
    )
    : tickerEmoji
  const tickerMessage = `${eventMessage}  ·  ${isCelebrating ? celebrationMessage : 'NOW CELEBRATING'}  ·  ${actionMessage}`
  const tickerContent = (
    <span className="seasonal-ticker__track" aria-hidden="true">
      {Array.from({ length: 16 }, (_, index) => (
        <span className="seasonal-ticker__message" key={index}>
          {tickerIcon}{'  '}{tickerMessage}
        </span>
      ))}
    </span>
  )

  if (activeId !== 'christmas') {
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
      window.dispatchEvent(new Event('portfolio-alive-snow-boost'))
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
