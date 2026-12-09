import { useState } from 'react'
import { useSeasonalTheme } from './SeasonalProvider'

export default function EasterEggs() {
  const { activeId, preferences } = useSeasonalTheme()
  const [feedback, setFeedback] = useState('')
  if (!activeId || preferences.mode === 'normal' || !preferences.animations) return null

  const decoration = {
    vesak: '🏮',
    'new-year': '🎆',
  }[activeId]

  if (!decoration) return null

  const trigger = () => {
    window.dispatchEvent(new Event('portfolio-alive-burst'))
    if (preferences.sound) {
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext
        if (!AudioContextClass) throw new Error('Web Audio unavailable')
        const audio = new AudioContextClass()
        const oscillator = audio.createOscillator()
        const gain = audio.createGain()
        oscillator.type = 'sine'
        oscillator.frequency.value = 659
        gain.gain.setValueAtTime(0.035, audio.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.5)
        oscillator.connect(gain)
        gain.connect(audio.destination)
        oscillator.start()
        oscillator.stop(audio.currentTime + 0.5)
      } catch {
        // Sound is optional and may be blocked by the browser.
      }
    }
    const messages = {
      christmas: 'A little more winter magic',
      vesak: 'May the light shine brighter',
      'new-year': 'Happy New Year!',
    }
    setFeedback(messages[activeId])
    window.setTimeout(() => setFeedback(''), 1800)
  }

  return (
    <button
      type="button"
      className={`seasonal-easter-egg seasonal-easter-egg--${activeId}`}
      onClick={trigger}
      aria-label={feedback || 'Activate seasonal decoration'}
    >
      <span aria-hidden="true">{decoration}</span>
      {feedback && <span className="seasonal-easter-egg__feedback">{feedback}</span>}
    </button>
  )
}
