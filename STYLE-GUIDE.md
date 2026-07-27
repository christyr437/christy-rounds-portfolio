# Portfolio Style Guide — "Structural"

Visual system for christyrounds.com. Reference implementation: option 1b.
Hard 12-column grid, visible cell borders, zero corner radius, mono for all
labels and metadata, seafoam as the only bright accent. Structure does the
decorating.

---

## Principles

1. **Lines, not boxes.** Sections divide by 1px hairlines and shared cell
   edges. No drop shadows, no floating cards, no rounded corners anywhere.
2. **Mono means metadata.** IBM Plex Mono is reserved for labels, dates, tags,
   status, and buttons. Never for prose. Inter carries every sentence.
3. **One accent.** Seafoam appears on section numbers, list markers, live
   badges, and the Resume nav cell. If everything is accented, nothing is.
4. **Numbered sections.** Every section owns a 3-column left rail: a number, a
   label, optionally one line of context. The rail is the page's spine.

---

## Color

| Token | Hex | Use |
|---|---|---|
| `--ground` | `#ffffff` | Page background. Hard rule — never beige or cream. |
| `--ink` | `#1e3238` | Headings, 2px structural rules, footer background |
| `--body` | `#3c545c` | Hero lede |
| `--soft` | `#4f6a74` | Body copy |
| `--bullet` | `#5c7079` | Achievement bullets |
| `--accent` | `#2b6777` | Links, button hover (AA at 6.4:1) |
| `--seafoam` | `#52ab98` | Section numbers, list markers, live status, Resume cell |
| `--chip` | `#e4f1ec` | Feature cell fill, photo wells |
| `--line` | `#d6e1ea` | Every 1px hairline |
| `--hover` | `#f6faf8` | Row and cell hover fill |
| `--muted` | `#8199a2` | Dates, captions, "in dev" status |

On dark (`--ink` backgrounds): accent `#7cc7b4`, body `#b8cdd3`, headings `#ffffff`.

**Constraint:** seafoam is a fill/dark-ground color. Do not use it for small
text on white — it fails contrast. Use `--accent` there.

---

## Type

Fonts: `Inter` 300/400/500/600 and `IBM Plex Mono` 400/500 (Google Fonts).

| Role | Size / line-height | Weight | Tracking |
|---|---|---|---|
| Hero | 86px / 0.94 | 600 | -0.045em |
| Section h2 | 40px / 1.1 | 600 | -0.035em |
| Role h3 | 26px | 600 | -0.03em |
| Essay title | 27px / 1.2 | 500 | -0.025em |
| Metric | 44px / 1 | 600 | -0.04em |
| Lede | 20px / 1.55 | 400 | — |
| Body | 16px / 1.7 | 400 | — |
| Bullet | 15px / 1.6 | 400 | — |
| Section label (mono) | 12px | 500 | 0.16em, uppercase |
| Meta (mono) | 11px | 400 | 0.1em, uppercase |

11px mono is the floor. Nothing smaller.

---

## Grid & space

- Page width **1240px**. Content runs edge to edge inside the frame — no outer
  gutter.
- Section layout: `grid-template-columns: repeat(12, 1fr)`; rail spans 3,
  content spans 9.
- Hero: copy spans 8, portrait spans 4.
- Rail cells: 40–48px vertical, 24px horizontal padding.
- Content cells: **40px left** (aligns off the rail border), 24px right.
- Experience rows: 36px vertical.
- Buttons 14px/22px. Nav cells 18px/20px.

### Rule weights
- `2px solid #1e3238` — major breaks only: under nav, under Writing, above footer.
- `1px solid #d6e1ea` — everything else, including all cell edges.
- `border-radius: 0` everywhere, no exceptions. No `box-shadow` on page elements.

---

## Components

**Button pair** — two links inside a single `1px solid #1e3238` frame, divided
by a 1px border. Primary is ink-filled white text, hovers to `--accent`.
Secondary is transparent, hovers to `--chip`.

**Nav** — wordmark `C.ROUNDS` (mono 13px, 0.16em, uppercase) left at 24px
padding; items right as bordered cells, each `border-left: 1px solid --line`.
Hover fills ink with white text. Last cell (Resume) is seafoam-filled with
`#12252a` text. Whole bar sits on a 2px ink bottom rule.

**Experience row** — 36px/24px padding; title h3 left, `COMPANY / 2017—` mono
right, baseline-aligned; one-sentence summary; bullets with a seafoam `→`
marker. Hover fills `--hover`.

**Tag** — mono 11px, 0.08em, uppercase, `1px solid --line`, 5px/10px padding.

**Status** — mono 10px, 0.1em, uppercase. Live = seafoam. In dev = muted.

**Build row** — `grid-template-columns: 240px 1fr 200px`, baseline-aligned:
name (Inter 16 / 500), description (Inter 15, muted), status right-aligned.
Hover fills `--hover`.

---

## Motion

- Hover transitions: **150ms**, `background` and `color` only.
- Hero entrance: 600ms rise from 14px, once on load.
- No parallax, no scroll-jacking, no scale or lift on hover.
- Respect `prefers-reduced-motion`.

---

## Voice

- Declarative. Short sentences. Numbers over adjectives.
- Lead with the outcome, then the method.
- No "passionate about", no "leveraging", no exclamation marks.
- Page order: **Writing → Journey → Experience → Proof → Builds.**
  Writing leads because thought leadership is the primary signal; the proof
  metrics support the builds rather than carrying the top of the page.

---

## Tokens

```css
:root {
  --ground:#ffffff;  --ink:#1e3238;     --soft:#4f6a74;   --body:#3c545c;
  --accent:#2b6777;  --seafoam:#52ab98; --chip:#e4f1ec;   --line:#d6e1ea;
  --hover:#f6faf8;   --muted:#8199a2;   --bullet:#5c7079;
  --on-dark-accent:#7cc7b4; --on-dark-body:#b8cdd3;

  --font-sans:'Inter',system-ui,sans-serif;
  --font-mono:'IBM Plex Mono',ui-monospace,monospace;

  --text-hero:86px/0.94;   --track-hero:-0.045em;
  --text-h2:40px/1.1;      --track-h2:-0.035em;
  --text-h3:26px;          --track-h3:-0.03em;
  --text-essay:27px/1.2;   --text-metric:44px;
  --text-lede:20px/1.55;   --text-body:16px/1.7;   --text-bullet:15px/1.6;
  --label:12px/0.16em uppercase mono;  --meta:11px/0.1em uppercase mono;

  --radius:0;  --rule-major:2px solid var(--ink);  --rule:1px solid var(--line);
  --pad-cell:40px 24px;  --pad-content-left:40px;  --pad-btn:14px 22px;
  --dur:150ms;
}
```

### Tailwind equivalent

```js
// tailwind.config.js — theme.extend
colors: {
  ground:'#ffffff', ink:'#1e3238', soft:'#4f6a74', body:'#3c545c',
  accent:'#2b6777', seafoam:'#52ab98', chip:'#e4f1ec', line:'#d6e1ea',
  hover:'#f6faf8', muted:'#8199a2', bullet:'#5c7079',
},
fontFamily: {
  sans:['Inter','system-ui','sans-serif'],
  mono:['IBM Plex Mono','ui-monospace','monospace'],
},
borderRadius: { DEFAULT:'0' },
```
