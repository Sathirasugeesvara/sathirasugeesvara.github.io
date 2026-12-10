import { LUNAR_EVENT_DATES } from './eventCalendar.js'

const pad = (value) => String(value).padStart(2, '0')

export function getColomboDate(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Colombo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date)
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]))
  return new Date(Number(values.year), Number(values.month) - 1, Number(values.day))
}

export function toDateKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function isDateInRange(dateKey, start, end) {
  return dateKey >= start && dateKey <= end
}

export function detectActiveEvent(date = new Date()) {
  const localDate = getColomboDate(date)
  const key = toDateKey(localDate)
  // Birthday ranges take priority over other events.
  const birthdayRange = LUNAR_EVENT_DATES.birthday?.[localDate.getFullYear()]
  if (birthdayRange && isDateInRange(key, birthdayRange[0], birthdayRange[1])) {
    return 'birthday'
  }

  for (const [id, years] of Object.entries(LUNAR_EVENT_DATES)) {
    for (const range of Object.values(years)) {
      if (isDateInRange(key, range[0], range[1])) {
        return id
      }
    }
  }

  return null
}
