# Christy Rounds — Portfolio Site — CLAUDE.md

> Portfolio conventions in `~/local/claude-projects/CLAUDE.md` apply. After `git init`, run
> `bash ~/local/claude-projects/scripts/install_hooks.sh` to install the secret-scan hook.

## ⚠️ Rule #1: this repo is PUBLIC
No personal/household/financial data, no family names, no client names, no API keys — ever,
in any file or commit. Screenshots and code excerpts from the other portfolio apps must be
genericized BEFORE they enter this repo (git history is forever). The other app repos stay
private; never link their source.

## What this is
Christy's resume portfolio for a senior AI/product job search: her story, experience, and a
showcase of her AI-builder work. Roam is the flagship case study; the other apps get honest
project cards.

## Use cases & non-goals

**User:** a recruiter or hiring manager for a senior AI/product role.
**Success criterion:** they understand Christy's story and see credible AI-builder evidence without leaving the site.

Status words are fixed — `planned`, `building`, `shipped`, `dropped` — because
`scripts/scope_audit.py` parses them. Update a row in the same session the work ships.

<!-- use-cases:start -->
| # | Use case | Status | Notes |
|---|---|---|---|
| UC1 | A recruiter gets the whole story in one scroll of `/` | building | Rebuilt 2026-07-26 on the "Structural" system in the guide's order: hero → 01 Writing → 02 Journey → 03 Experience → 04 Proof → 05 Builds → 06 Contact. **Copy is still placeholder** — the journey interview and voice pass are the remaining work. `practice.js` ("In practice") and `hero.highlights` are now unrendered: the guide's page order has no slot for them, pending Christy's call |
| UC2 | Deep-dive Roam case study at `/work/roam` | building | Restyled 2026-07-26 to the numbered-section system; case study still needs co-writing + genericized screenshots |
| UC3 | Print-ready resume at `/resume` (→ PDF via browser print) | building | Renders the full `fullHistory` chronology with a "Print / Save as PDF" button and `@media print` rules. **The printed PDF has not been eyeballed** — needs one manual check |
| UC4 | Be live on the public internet | planned | Public GitHub repo created; needs linking to a Vercel project |
<!-- use-cases:end -->

**Sequencing:** copy before deploy — an empty-sounding site is worse than no site. UC1's
journey interview should happen in a fresh chat.

**Non-goals (do not build without updating this section first):**
- No backend, no auth, no Supabase, no analytics, no contact form (LinkedIn/Medium links only)
- No source links to the private app repos
- No blog — writing lives on Medium, linked from here

## Content rules
- Voice is Christy's own — all narrative copy is co-written with her, never auto-generated.
  Calibrate against her Medium articles (conversational-strategic, first-person).
- **Claim audit**: Roam v1's agents are single structured-JSON completions — never claim
  streaming, tool use, or an agentic loop as shipped. The agentic loop is Roam v2's *planned*
  reference implementation.
- Content lives in `src/content/*.js` — one module per section so edits stay localized.

## Path
`/Users/christy/local/claude-projects/christy-rounds-portfolio/`

## Stack
- React 19 + Vite + Tailwind v4 + react-router-dom
- Static — no backend
- Vercel

## Local dev
```bash
npm run dev   # http://localhost:5173
```
No `.env.local` needed.

## Design system — "Structural"

**`STYLE-GUIDE.md` in this repo root is the single source of truth.** Read it before any
visual change. What follows is orientation only; where the two disagree, the style guide wins.

- Adopted 2026-07-26, replacing the earlier "editorial bands" system (deep-teal gradient hero,
  rounded cards, horizontal project scroller — all removed).
- The four principles: **lines not boxes** (hairlines and shared cell edges — no shadows, no
  floating cards, no corner radius anywhere); **mono means metadata** (IBM Plex Mono for
  labels, dates, tags, status, buttons — Inter carries every sentence); **one accent**
  (seafoam `#52ab98` only on section numbers, list markers, live badges, and the Resume nav
  cell); **numbered sections** (every section owns a 3-column left rail — number, label,
  optional context line).
- Ground stays white — never beige or cream (Christy's standing rule; cream reads
  "Claude branded" to her).
- Grid: 1240px page, `repeat(12, 1fr)`; rail spans 3, content spans 9; hero copy 8 / portrait 4.
- Page order is fixed by the guide: **Hero → Writing → Journey → Experience → Proof → Builds
  → Contact.** Writing leads because thought leadership is the primary signal.
- Tokens live in `src/index.css` as Tailwind v4 `@theme`. Two renames from the guide's CSS
  var names, to avoid Tailwind collisions: guide `--body` → `--color-lede` (collided with the
  `text-body` size token), guide `--hover` → `--color-rowhover` (collided with the `hover:`
  variant).
- Two knowing deviations, both flagged to Christy: the guide's 10px Status conflicts with its
  own 11px mono floor — the floor wins; and the guide is silent on mobile, so the 86px hero
  steps down by breakpoint in `src/index.css`.
- Shared primitives live in `src/components/ui.jsx` (`Frame`, `Section`, `Label`, `Meta`,
  `Tag`, `Status`, `ButtonPair`). Compose these — never hand-roll a border or a cell padding
  that a primitive already provides.

## Key files
- `STYLE-GUIDE.md` — the design system. Source of truth for anything visual.
- `src/App.jsx` — routes: `/`, `/work/roam`, `/resume`, catch-all → `/`
- `src/index.css` — design tokens (Tailwind v4 `@theme`) + motion + print rules
- `src/content/` — all copy (hero, experience, journey, practice, proof, projects, roam,
  writing, resume)
- `src/pages/` — Home, RoamCaseStudy, Resume
- `src/components/` — `ui.jsx` (shared structural primitives), Nav, Footer

## Deployment
- Platform: Vercel (`vercel.json` SPA rewrite)
- URL: not yet deployed
- GitHub: **public** remote via SSH (deliberate exception to the private-remote rule)

## Status
- Phase: 0-1 — scaffold + walking skeleton
- Next:
  - Content co-writing sessions with Christy (hero + experience first)
  - Genericized app screenshots
  - Vercel deploy once the public repo exists
