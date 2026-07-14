# christy-rounds-portfolio

Personal resume portfolio of **Christy Rounds** — product builder, strategist, and UX
research leader — showcasing hands-on AI builder work.

**Live site:** _not yet deployed_

## Stack

- React 19 + Vite + Tailwind CSS v4
- `react-router-dom` — three routes: home, case study, print-styled resume
- Static site, no backend — deployed on Vercel

## Design notes

- Editorial identity: Fraunces display type over a warm-cream ground, Inter for body copy
- Semantic type scale (four tokens, 15px readable floor) instead of per-component font sizes
- `/resume` is the single source of truth for the resume — print CSS turns it into the PDF

## Develop

```bash
npm install
npm run dev
```
