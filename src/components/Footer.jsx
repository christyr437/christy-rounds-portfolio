import { hero } from '../content/hero.js'

export default function Footer() {
  return (
    <footer id="contact" className="no-print bg-ink">
      <div className="mx-auto max-w-6xl px-8 py-14">
        <h2 className="font-display text-2xl font-semibold text-white">Say hello</h2>
        <p className="mt-3 max-w-xl text-secondary text-mist">
          The best way to reach me is LinkedIn — or read more of my thinking on Medium.
        </p>
        <div className="mt-6 flex gap-4">
          <a
            href={hero.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-seafoam px-5 py-2 text-caption font-semibold text-ink transition-colors hover:bg-seafoam-light"
          >
            LinkedIn
          </a>
          <a
            href={hero.links.medium}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-mist/40 px-5 py-2 text-caption font-medium text-white transition-colors hover:border-seafoam-light hover:text-seafoam-light"
          >
            Medium
          </a>
        </div>
        <p className="mt-12 text-caption text-mist/70">
          {/* TODO: link "open source" to the public repo once it exists */}©{' '}
          {new Date().getFullYear()} Christy Rounds · Built with React, Tailwind, and Claude Code
        </p>
      </div>
    </footer>
  )
}
