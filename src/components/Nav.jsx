import { Link, useLocation } from 'react-router-dom'

// Order mirrors the page order set by STYLE-GUIDE.md:
// Writing → Journey → Experience → Proof → Builds.
const links = [
  { to: '/#writing', label: 'Writing' },
  { to: '/#journey', label: 'Journey' },
  { to: '/#experience', label: 'Experience' },
  { to: '/#proof', label: 'Proof' },
  { to: '/#builds', label: 'Builds' },
  { to: '/resume', label: 'Resume' },
]

/* Nav cells fill on hover, so the browser default ring is unreliable — each
   cell restates it. The ring is drawn inside the cell (`-outline-offset-2`)
   because the cells sit flush against each other and the page frame. Ink on
   the seafoam Resume cell; accent everywhere else on white. */
const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2'
const FOCUS_ACCENT = `${FOCUS} focus-visible:outline-accent`
const FOCUS_INK = `${FOCUS} focus-visible:outline-ink`

export default function Nav() {
  const { pathname } = useLocation()

  return (
    <header className="no-print sticky top-0 z-10 border-b-2 border-b-ink bg-ground">
      <nav className="mx-auto flex w-full max-w-page flex-wrap items-stretch justify-between border-line lg:border-x">
        <Link
          to="/"
          className={`self-center px-6 py-[18px] font-mono text-[13px] font-medium tracking-[0.16em] uppercase text-ink transition-colors duration-150 hover:text-accent ${FOCUS_ACCENT}`}
        >
          C.Rounds
        </Link>
        <ul className="flex flex-wrap items-stretch">
          {links.map(({ to, label }, i) => {
            const [path, hash] = to.split('#')
            const isResume = i === links.length - 1
            const target =
              hash && pathname === '/' ? { hash: `#${hash}` } : { pathname: path || '/', hash }
            return (
              <li key={to} className="flex border-l border-line">
                <Link
                  to={target}
                  className={`px-5 py-[18px] font-mono text-tag uppercase transition-colors duration-150 ${
                    isResume
                      ? `bg-seafoam text-[#12252a] hover:bg-ink hover:text-white ${FOCUS_INK}`
                      : `text-soft hover:bg-ink hover:text-white ${FOCUS_ACCENT}`
                  }`}
                >
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
