// Project cards. Facts verified against each app's source 2026-07-14.
// Honest framing is a hard rule: no feature claimed that isn't shipped.

export const projects = [
  {
    id: 'family-weekend-planner',
    name: 'Family Weekend Planner',
    tag: 'Live',
    description:
      'Weekend activity discovery for a household — save ideas, track what you actually did, bookmark local event sites.',
    facts: [
      'Magic-link auth and row-level security on every table — the reference architecture the other apps copy',
      'AI weekend suggestions designed and deliberately sequenced behind a shared agent pattern, not built bespoke',
    ],
    stack: ['React', 'Supabase', 'Vercel'],
    liveUrl: 'https://family-weekend-planner.vercel.app',
  },
  {
    id: 'pt-tracker',
    name: 'PT Tracker',
    tag: 'Live',
    description:
      'Installable PWA for daily physical-therapy tracking — exercise library, session history, offline-first.',
    facts: [
      'localStorage as the architecture, not a gap: no backend, no auth, instant everywhere',
      'JSON export/import backup and a real service-worker PWA',
    ],
    stack: ['React', 'PWA', 'Vercel'],
    liveUrl: 'https://pt-tracker-beryl.vercel.app',
  },
  {
    id: 'waypoint',
    name: 'Waypoint',
    tag: 'In development',
    description:
      'Financial planning tool modeling debt-paydown strategy and purchase timelines. Private by design — no demo.',
    facts: [
      'A real amortization engine: month-by-month interest/principal across dual scenarios',
      'Pricing research designed to reuse the portfolio-wide agent pattern',
    ],
    stack: ['React', 'Supabase'],
    liveUrl: null,
  },
  {
    id: 'meal-planner',
    name: 'Meal Planner',
    tag: 'In development',
    description:
      'Household cookbook and recipe library, migrated from Notion into Supabase.',
    facts: [
      'Shipped today: auth plus recipe browsing on a shared household backend',
      'Claude-assisted weekly planning and grocery lists are on the roadmap — not built yet, and the card says so',
    ],
    stack: ['React', 'Supabase'],
    liveUrl: null,
  },
]
