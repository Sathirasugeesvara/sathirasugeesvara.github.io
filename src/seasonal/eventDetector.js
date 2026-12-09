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
  return new Date(`${values.year}-${values.month}-${values.day}T00:00:00+05:30`)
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
  const month = localDate.getMonth() + 1
  const day = localDate.getDate()

  // Birthday ranges take priority over other events.
  const birthdayRange = LUNAR_EVENT_DATES.birthday?.[localDate.getFullYear()]
  if (birthdayRange && isDateInRange(key, birthdayRange[0], birthdayRange[1])) {
    return 'birthday'
  }

  const fixed = [
    { id: 'new-year', month: 1, day: 1, priority: 100 },
    { id: 'independence', month: 2, day: 4, priority: 90 },
    { id: 'valentines', month: 2, day: 14, priority: 80 },
    { id: 'halloween', month: 10, day: 31, priority: 80 },
  ]
  const fixedMatch = fixed.find((event) => event.month === month && event.day === day)
  if (fixedMatch) return fixedMatch.id

  // Lunar/changeable celebrations use explicitly configured ranges.
  for (const [id, years] of Object.entries(LUNAR_EVENT_DATES)) {
    for (const range of Object.values(years)) {
      if (isDateInRange(key, range[0], range[1])) {
        return id
      }
    }
  }

  return null
}
