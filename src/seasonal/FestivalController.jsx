import { useEffect, useId, useRef, useState } from 'react'
import { HiCheck, HiChevronDown, HiX } from 'react-icons/hi'
import { FESTIVAL_CONFIG, FESTIVAL_OPTIONS } from './eventCalendar'
import { useSeasonalTheme } from './SeasonalProvider'

function SettingsSelect({ label, value, options, onChange }) {
  const id = useId()
  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const optionRefs = useRef([])
  const selectedIndex = Math.max(options.findIndex((option) => option.value === value), 0)
  const [activeIndex, setActiveIndex] = useState(selectedIndex)
  const [isOpen, setIsOpen] = useState(false)
  const selectedOption = options[selectedIndex]

  useEffect(() => {
    if (!isOpen) return
    const closeOnOutside = (event) => {
      if (!rootRef.current?.contains(event.target)) setIsOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutside)
    return () => document.removeEventListener('pointerdown', closeOnOutside)
  }, [isOpen])

  useEffect(() => {
    if (isOpen) optionRefs.current[activeIndex]?.focus()
  }, [activeIndex, isOpen])

  const openMenu = () => {
    setActiveIndex(selectedIndex)
    setIsOpen(true)
  }

  const moveFocus = (nextIndex) => {
    const normalizedIndex = (nextIndex + options.length) % options.length
    setActiveIndex(normalizedIndex)
    optionRefs.current[normalizedIndex]?.focus()
  }

  const handleOptionKeyDown = (event, index) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      moveFocus(index + 1)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      moveFocus(index - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      moveFocus(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      moveFocus(options.length - 1)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      setIsOpen(false)
      triggerRef.current?.focus()
    } else if (event.key === 'Tab') {
      setIsOpen(false)
    }
  }

  return (
    <div className="festival-controller__select-field" ref={rootRef}>
      <span className="festival-controller__field-label" id={`${id}-label`}>{label}</span>
      <button
        ref={triggerRef}
        type="button"
        className={`festival-controller__select-trigger${isOpen ? ' festival-controller__select-trigger--open' : ''}`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={`${id}-options`}
        onClick={() => (isOpen ? setIsOpen(false) : openMenu())}
        onKeyDown={(event) => {
          if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
            event.preventDefault()
            if (!isOpen) openMenu()
          }
        }}
      >
        <span id={`${id}-value`} className="festival-controller__select-value">
          {selectedOption.icon && <span aria-hidden="true">{selectedOption.icon}</span>}
          {selectedOption.label}
        </span>
        <HiChevronDown
          className={`festival-controller__select-chevron${isOpen ? ' festival-controller__select-chevron--open' : ''}`}
          aria-hidden="true"
        />
      </button>
      {isOpen && (
        <div
          id={`${id}-options`}
          className="festival-controller__select-options"
          role="listbox"
          aria-labelledby={`${id}-label`}
        >
          {options.map((option, index) => (
            <button
              key={option.value}
              ref={(element) => { optionRefs.current[index] = element }}
              type="button"
              role="option"
              aria-selected={option.value === value}
              tabIndex={activeIndex === index ? 0 : -1}
              className={`festival-controller__select-option${option.value === value ? ' festival-controller__select-option--selected' : ''}`}
              onClick={() => {
                onChange(option.value)
                setIsOpen(false)
                triggerRef.current?.focus()
              }}
              onKeyDown={(event) => handleOptionKeyDown(event, index)}
            >
              <span className="festival-controller__select-option-copy">
                {option.icon && <span className="festival-controller__select-option-icon" aria-hidden="true">{option.icon}</span>}
                <span>
                  <span className="festival-controller__select-option-label">{option.label}</span>
                  {option.description && <span className="festival-controller__select-option-description">{option.description}</span>}
                </span>
              </span>
              {option.value === value && <HiCheck aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

const modeOptions = [
  { value: 'automatic', label: 'Automatic', description: 'Follow the calendar' },
  { value: 'normal', label: 'Normal', description: 'Turn seasonal effects off' },
  { value: 'explore', label: 'Explore', description: 'Preview a celebration' },
]

export default function FestivalController({ open, onOpenChange }) {
  const panelRef = useRef(null)
  const { preferences, updatePreferences } = useSeasonalTheme()

  useEffect(() => {
    if (!open) return
    const previousFocus = document.activeElement
    const getFocusableElements = () => (
      panelRef.current?.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      ) || []
    )
    const focusableElements = getFocusableElements()
    focusableElements[0]?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onOpenChange(false)
        return
      }

      if (event.key !== 'Tab') return
      const elements = getFocusableElements()
      const first = elements[0]
      const last = elements[elements.length - 1]

      if (!first || !last) {
        event.preventDefault()
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      previousFocus?.focus?.()
    }
  }, [open, onOpenChange])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const closeOnOutside = (event) => {
      if (event.target instanceof Element && event.target.closest('[data-settings-trigger]')) return
      if (panelRef.current && !panelRef.current.contains(event.target)) onOpenChange(false)
    }
    window.addEventListener('pointerdown', closeOnOutside)
    return () => window.removeEventListener('pointerdown', closeOnOutside)
  }, [open, onOpenChange])

  return (
    <div
      className="festival-controller"
      hidden={!open}
      onClick={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false)
      }}
    >
      <div
        id="festival-settings-panel"
        className="festival-controller__panel"
        ref={panelRef}
        role="dialog"
        aria-label="Festival mode settings"
        aria-modal="true"
      >
        <div className="festival-controller__heading">
          <div>
            <p>SETTINGS</p>
            <span>Seasonal experience</span>
          </div>
          <button type="button" onClick={() => onOpenChange(false)} aria-label="Close seasonal settings">
            <HiX />
          </button>
        </div>

        <SettingsSelect
          label="Mode"
          value={preferences.mode}
          options={modeOptions}
          onChange={(mode) => updatePreferences({ mode })}
        />

        {preferences.mode === 'explore' && (
          <SettingsSelect
            label="Festival preview"
            value={preferences.festival}
            options={FESTIVAL_OPTIONS.map((festival) => ({
              value: festival.id,
              label: festival.name,
              description: FESTIVAL_CONFIG[festival.id].label,
              icon: FESTIVAL_CONFIG[festival.id].emoji,
            }))}
            onChange={(festival) => updatePreferences({ festival })}
          />
        )}

        <label className="festival-controller__toggle">
          <span>Seasonal animations</span>
          <input
            type="checkbox"
            checked={preferences.animations}
            onChange={(event) => updatePreferences({ animations: event.target.checked })}
          />
        </label>

        <label className="festival-controller__toggle">
          <span>Optional sound</span>
          <input
            type="checkbox"
            checked={preferences.sound}
            onChange={(event) => updatePreferences({ sound: event.target.checked })}
          />
        </label>

        <button
          type="button"
          className="festival-controller__restore"
          onClick={() => updatePreferences({ mode: 'automatic' })}
        >
          Restore automatic mode
        </button>
      </div>
    </div>
  )
}
