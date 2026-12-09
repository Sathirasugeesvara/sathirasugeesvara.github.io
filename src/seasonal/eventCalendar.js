export const FESTIVAL_OPTIONS = [
  { id: 'new-year', name: 'New Year' },
  { id: 'independence', name: 'Independence Day' },
  { id: 'valentines', name: "Valentine's Day" },
  { id: 'avurudu', name: 'Sinhala & Tamil New Year' },
  { id: 'vesak', name: 'Vesak' },
  { id: 'poson', name: 'Poson' },
  { id: 'esala', name: 'Esala Perahera' },
  { id: 'halloween', name: 'Halloween' },
  { id: 'deepavali', name: 'Deepavali' },
  { id: 'christmas', name: 'Christmas' },
  { id: 'birthday', name: 'Birthday' },
]

export const FESTIVAL_CONFIG = {
  'new-year': {
    name: 'New Year', label: 'NEW YEAR CELEBRATION', emoji: '🎆',
    loaderText: 'A new chapter is loading...',
    colors: ['#fff2a8', '#f6c453', '#35c7c1'],
  },
  independence: {
    name: 'Independence Day', label: 'INDEPENDENCE DAY', emoji: '🦁',
    loaderText: 'Celebrating Sri Lanka...',
    colors: ['#d9a441', '#ff7a45', '#5b91ff'],
  },
  valentines: {
    name: "Valentine's Day", label: "VALENTINE'S DAY", emoji: '❤️',
    loaderText: 'A little love is on the way...',
    colors: ['#ffb3c7', '#ff4d6d', '#b5179e'],
  },
  avurudu: {
    name: 'Sinhala & Tamil New Year', label: 'AVURUDU SEASON', emoji: '☀️',
    loaderText: 'A little celebration is on its way...',
    colors: ['#f6c453', '#d45d5d', '#7aa35a'],
  },
  vesak: {
    name: 'Vesak', label: 'VESAK SEASON', emoji: '🏮',
    loaderText: 'Lighting up your experience...',
    colors: ['#c4a7ff', '#89b7ff', '#fff4bf'],
  },
  poson: {
    name: 'Poson', label: 'POSON SEASON', emoji: '🪷',
    loaderText: 'Preparing a peaceful experience...',
    colors: ['#dceeff', '#78b7e4', '#f8f7ff'],
  },
  esala: {
    name: 'Esala Perahera', label: 'ESALA PERAHERA', emoji: '🐘',
    loaderText: 'Golden moments are loading...',
    colors: ['#ffd166', '#c49a49', '#f4a261'],
  },
  halloween: {
    name: 'Halloween', label: 'HALLOWEEN NIGHT', emoji: '🎃',
    loaderText: 'Something spooky is coming...',
    colors: ['#bd7cff', '#ff9f1c', '#3a2468'],
  },
  deepavali: {
    name: 'Deepavali', label: 'DEEPAVALI', emoji: '🪔',
    loaderText: 'Lighting festive moments...',
    colors: ['#ffd166', '#ff8c42', '#fff0a8'],
  },
  christmas: {
    name: 'Christmas', label: 'NOW CELEBRATING: CHRISTMAS', emoji: '🎄',
    loaderText: 'Preparing a little Christmas magic...',
    colors: ['#e8eef4', '#c74a4a', '#d6b46a'],
  },
  birthday: {
    name: 'Birthday', label: 'HAPPY BIRTHDAY', emoji: '🎂',
    loaderText: "It's a special day!",
    colors: ['#fff0a8', '#d6b46a', '#ffb3c7'],
  },
}

// Lunar and annually configured event dates are deliberately listed here.
export const LUNAR_EVENT_DATES = {
  avurudu: {
    2025: ['2025-04-14', '2025-04-14'],
    2026: ['2026-04-14', '2026-04-14'],
  },
  vesak: {
    2025: ['2025-05-12', '2025-05-13'],
    2026: ['2026-05-31', '2026-06-01'],
  },
  poson: {
    2025: ['2025-06-10', '2025-06-10'],
    2026: ['2026-06-29', '2026-06-29'],
  },
  esala: {
    2025: ['2025-07-30', '2025-08-09'],
    2026: ['2026-07-29', '2026-08-09'],
  },
  deepavali: {
    2025: ['2025-10-20', '2025-10-20'],
    2026: ['2026-11-08', '2026-11-08'],
  },
  christmas: {
    2026: ['2026-12-01', '2026-12-30'],
    2027: ['2027-12-01', '2027-12-30'],
    2028: ['2028-12-01', '2028-12-30'],
    2029: ['2029-12-01', '2029-12-30'],
    2030: ['2030-12-01', '2030-12-30'],
    2031: ['2031-12-01', '2031-12-30'],
    2032: ['2032-12-01', '2032-12-30'],
    2033: ['2033-12-01', '2033-12-30'],
    2034: ['2034-12-01', '2034-12-30'],
    2035: ['2035-12-01', '2035-12-30'],
    2036: ['2036-12-01', '2036-12-30'],
    2037: ['2037-12-01', '2037-12-30'],
    2038: ['2038-12-01', '2038-12-30'],
    2039: ['2039-12-01', '2039-12-30'],
    2040: ['2040-12-01', '2040-12-30'],
  },
  birthday: {
    2026: ['2026-02-03', '2026-02-03'],
    2027: ['2027-02-03', '2027-02-03'],
    2028: ['2028-02-03', '2028-02-03'],
    2029: ['2029-02-03', '2029-02-03'],
    2030: ['2030-02-03', '2030-02-03'],
    2031: ['2031-02-03', '2031-02-03'],
    2032: ['2032-02-03', '2032-02-03'],
    2033: ['2033-02-03', '2033-02-03'],
    2034: ['2034-02-03', '2034-02-03'],
    2035: ['2035-02-03', '2035-02-03'],
    2036: ['2036-02-03', '2036-02-03'],
    2037: ['2037-02-03', '2037-02-03'],
    2038: ['2038-02-03', '2038-02-03'],
    2039: ['2039-02-03', '2039-02-03'],
    2040: ['2040-02-03', '2040-02-03'],
  },
}
