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
**Core use cases:**
- A recruiter gets the whole story in one scroll of `/`
- Deep-dive Roam case study at `/work/roam`
- Print-ready resume at `/resume` (→ PDF via browser print)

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

## Design system — personal editorial identity
- Fonts: Inter only (display + body) — Christy chose all-sans; `--font-display` stays a
  separate token so a heading-font swap is one line
- Palette "Deep Teal" (decided with Christy 2026-07-15 from her inspiration set —
  **white ground, never beige/cream**: reads "Claude branded" to her): ground `#FFFFFF`,
  ink `#1E3238`, soft `#4F6A74`, accent `#2B6777` (CTAs/links — passes AA both as fill
  and text, 6.4:1), accent-deep `#235567`, line `#D6E1EA`, band `#F2F2F2` (tinted
  sections), chip `#E4F1EC` (seafoam tints)
- Home layout (Christy's spec): full-width bands — hero (headline + profile photo, no
  name card) → thin Writing strip (Medium = personal thought leadership, not job output)
  → Experience timeline + "In practice" photo case studies → AI builder work (Roam
  feature + horizontal project scroller) → contact strip
- Semantic type tokens only (mechanism borrowed from roam-v2): `text-body 18 / text-secondary 17 /
  text-small 16 / text-caption 15` — fix small text by raising tokens, never per-component
- Font sizes: bump 1-2px above Tailwind defaults (portfolio rule)

## Key files
- `src/App.jsx` — routes: `/`, `/work/roam`, `/resume`, catch-all → `/`
- `src/content/` — all copy (hero, experience, projects, roam, writing, resume)
- `src/pages/` — Home, RoamCaseStudy, Resume
- `src/components/` — Nav, Footer, Section, ProjectCard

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
