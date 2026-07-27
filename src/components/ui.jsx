/**
 * Shared structural primitives for the "Structural" system (STYLE-GUIDE.md).
 *
 * The rules these encode, so pages don't have to re-decide them:
 *   - Lines, not boxes. 1px `line` hairlines; 2px `ink` only for major breaks.
 *   - Mono (IBM Plex Mono) for labels, dates, tags, status, buttons. Never prose.
 *   - Seafoam only on section numbers, list markers, live status, Resume nav cell.
 *   - Every section owns a 3-column rail; content spans the other 9.
 *
 * Pages should compose these rather than hand-rolling borders and padding.
 */
import { Link } from 'react-router-dom'

/* ---------------------------------------------------------------- *
 * Page frame — 1240px, edge to edge inside hairline side borders.
 * ---------------------------------------------------------------- */
export function Frame({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-page border-line lg:border-x ${className}`}>
      {children}
    </div>
  )
}

/* ---------------------------------------------------------------- *
 * Mono helpers
 * ---------------------------------------------------------------- */

/** Section label: mono 12px / 0.16em / uppercase. */
export function Label({ children, className = '' }) {
  return (
    <span className={`font-mono text-label uppercase ${className}`}>{children}</span>
  )
}

/** Metadata: mono 11px / 0.1em / uppercase. Dates, companies, captions. */
export function Meta({ children, className = 'text-muted' }) {
  return <span className={`font-mono text-meta uppercase ${className}`}>{children}</span>
}

/** Tag: mono 11px / 0.08em / uppercase inside a hairline. */
export function Tag({ children }) {
  return (
    <span className="border border-line px-2.5 py-[5px] font-mono text-tag uppercase text-soft">
      {children}
    </span>
  )
}

/**
 * Status: live = seafoam, in dev = muted.
 *
 * Two places the guide argues with itself, resolved here:
 *  - It specifies 10px, but also sets an 11px mono floor. The floor wins.
 *  - Principle 3 sanctions seafoam for live badges, but the colour constraint
 *    says seafoam must never be small text on white (11px seafoam on white is
 *    2.3:1 — fails AA). Resolved by making "live" a seafoam FILL with dark
 *    text, which is what the guide says seafoam is for. Same treatment as the
 *    Resume nav cell, so the one accent reads consistently.
 */
export function Status({ live, children }) {
  return (
    <span
      className={`inline-block font-mono text-meta uppercase ${
        live ? 'bg-seafoam px-2 py-1 text-[#12252a]' : 'text-muted'
      }`}
    >
      {children}
    </span>
  )
}

/* ---------------------------------------------------------------- *
 * Section — numbered, 12-column, rail + content.
 * ---------------------------------------------------------------- */

/**
 * @param {string}  id       anchor id
 * @param {string}  number   e.g. "01" — rendered seafoam in the rail
 * @param {string}  label    rail label, mono uppercase
 * @param {string} [context] optional one line of rail context
 * @param {boolean} [majorRule] 2px ink top rule instead of the 1px hairline
 * @param {boolean} [flush]  content cell without its own padding (for row lists
 *                           that supply their own 36px/24px rows)
 * @param {string} [headingLevel] tag for the rail label. Defaults to `h2` so
 *                           every numbered section contributes a real heading
 *                           and pages never need `sr-only` stand-ins; pass
 *                           `'span'` for a section that is not a document
 *                           outline entry.
 */
export function Section({
  id,
  number,
  label,
  context,
  children,
  majorRule = false,
  flush = false,
  headingLevel: RailHeading = 'h2',
  className = '',
}) {
  return (
    <section
      id={id}
      className={`grid scroll-mt-16 grid-cols-1 lg:grid-cols-12 ${
        majorRule ? 'border-t-2 border-t-ink' : 'border-t border-t-line'
      } border-line ${className}`}
    >
      <div className="px-6 py-10 lg:col-span-3 lg:border-r lg:border-line lg:py-12">
        <div className="font-mono text-label text-seafoam">{number}</div>
        <RailHeading className="mt-2 block font-mono text-label uppercase text-ink">
          {label}
        </RailHeading>
        {context && <p className="mt-3 max-w-[22ch] text-bullet text-muted">{context}</p>}
      </div>
      <div className={`lg:col-span-9 ${flush ? '' : 'px-6 py-10 lg:pl-10 lg:pr-6 lg:py-12'}`}>
        {children}
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- *
 * Button pair — two links in one ink frame, divided by a 1px border.
 * ---------------------------------------------------------------- */

/**
 * `onDark` re-colours the pair for an ink ground (the footer): the frame and
 * divider go translucent white, primary fills seafoam, secondary is white text.
 * Everything else — padding, mono type, 150ms transition, focus ring — is
 * shared, so there is exactly one definition of a button in the system.
 */
export function ButtonPair({ children, onDark = false }) {
  return (
    <div className={`inline-flex flex-wrap border ${onDark ? 'border-white/25' : 'border-ink'}`}>
      {children}
    </div>
  )
}

/** Padding, type, and motion every button shares. Guide: 14px/22px, mono 11px. */
const BTN_BASE = 'px-[22px] py-[14px] font-mono text-tag uppercase transition-colors duration-150'
const BTN_FOCUS =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
/* On ink the accent ring disappears; the on-dark accent is the legible one. */
const BTN_FOCUS_DARK =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ondark-accent'

export function PrimaryButton({ href, to, onClick, onDark = false, children, ...rest }) {
  const cls = onDark
    ? `bg-seafoam text-[#12252a] hover:bg-ondark-accent ${BTN_BASE} ${BTN_FOCUS_DARK}`
    : `bg-ink text-white hover:bg-accent ${BTN_BASE} ${BTN_FOCUS}`
  return (
    <Anchor href={href} to={to} onClick={onClick} className={cls} {...rest}>
      {children}
    </Anchor>
  )
}

export function SecondaryButton({ href, to, onClick, onDark = false, children, ...rest }) {
  const cls = onDark
    ? `border-l border-white/25 text-white hover:bg-white/10 ${BTN_BASE} ${BTN_FOCUS_DARK}`
    : `border-l border-ink text-ink hover:bg-chip ${BTN_BASE} ${BTN_FOCUS}`
  return (
    <Anchor href={href} to={to} onClick={onClick} className={cls} {...rest}>
      {children}
    </Anchor>
  )
}

/**
 * Renders a router Link for `to`, an external anchor for `href`, and a real
 * `<button type="button">` for a bare `onClick` (the resume's print action).
 */
function Anchor({ href, to, onClick, className, children }) {
  if (to) {
    return (
      <Link to={to} onClick={onClick} className={className}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" onClick={onClick} className={className}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} className={className}>
      {children}
    </button>
  )
}
