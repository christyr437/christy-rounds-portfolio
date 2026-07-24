import { Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/#about', label: 'About' },
  { to: '/#writing', label: 'Writing' },
  { to: '/#journey', label: 'Journey' },
  { to: '/#experience', label: 'Experience' },
  { to: '/#work', label: 'Work' },
  { to: '/resume', label: 'Resume' },
]

export default function Nav() {
  const { pathname } = useLocation()
  return (
    <header className="no-print sticky top-0 z-10 border-b border-line bg-ground/90 backdrop-blur">
      <nav className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-4">
        <Link
          to="/"
          aria-label="Home"
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent font-display text-caption font-semibold text-white"
        >
          CR
        </Link>
        <div className="flex items-center gap-4 sm:gap-5">
          {links.map(({ to, label }) => {
            const [path, hash] = to.split('#')
            const href = hash && pathname === '/' ? `#${hash}` : to
            return (
              <Link
                key={to}
                to={href.startsWith('#') ? { hash } : { pathname: path || '/', hash }}
                className="text-caption font-medium text-soft transition-colors hover:text-accent-deep"
              >
                {label}
              </Link>
            )
          })}
        </div>
      </nav>
    </header>
  )
}
