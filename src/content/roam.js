// Roam case study content. Technical facts verified against source 2026-07-14.
// CLAIM AUDIT RULE: v1 agents are single structured-JSON completions — no streaming,
// no tool use. The agentic loop is v2's PLANNED reference implementation.
// Narrative framing to be co-written with Christy.

export const roam = {
  name: 'Roam',
  kicker: 'Flagship case study',
  tagline:
    'A trip-planning app with four Claude-powered features — and an honest story about rebuilding it right.',
  liveUrl: 'https://roam-topaz.vercel.app',
  sections: [
    {
      id: 'problem',
      heading: 'The problem',
      body: '[DRAFT — co-write: why trip planning, what existing tools miss, the household use case.]',
    },
    {
      id: 'agents',
      heading: 'Four Claude-powered features',
      body: 'Each runs server-side as a Supabase edge function — the API key never reaches the browser — and returns a structured JSON completion tailored by a traveler profile.',
      items: [
        {
          name: 'Research',
          text: 'Generates a personalized destination discovery document. Fetches trip, profile, preferences, and past-trip summaries in parallel; enforces ownership through row-level security; caches results server-side for a week and uses prompt caching to cut token costs.',
        },
        {
          name: 'Reflect',
          text: 'After a trip, turns impressions into a narrative summary and proposes traveler-profile updates — a feedback loop that makes the next research run more personal.',
        },
        {
          name: 'Packing',
          text: 'Weather-aware packing suggestions: a free forecast API is summarized into one line of context, so the model skips rain gear on dry trips and adds layers for cold mornings.',
        },
        {
          name: 'Capture',
          text: 'Share a URL to the app and it extracts specific activities from the page into the trip — fetch, strip, extract, insert.',
        },
      ],
    },
    {
      id: 'architecture',
      heading: 'Architecture',
      body: '15+ Postgres tables, all with row-level security from day one; 21 numbered migrations; magic-link auth; a per-trip print-layout editor stored as JSONB; Unsplash trip covers.',
    },
    {
      id: 'v2',
      heading: 'The v1 → v2 rebuild',
      body: "[DRAFT — co-write: the honest story. v1 shipped and works, but accumulated structural debt — overlapping save systems, invisible trip lifecycle. v2 is a ground-up rebuild on the same database (additive-only schema, so v1 never breaks) with a designed system: a semantic type scale enforced at build time, a component library, and a living style guide. The next phase is rebuilding Research as a true agentic loop — tools, streaming, citations — as the portfolio's single reference implementation. Planned, not shipped, and that's the point of the story: knowing what to build once and reuse.]",
    },
  ],
}
