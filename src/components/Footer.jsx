import { hero } from '../content/hero.js'

export default function Footer() {
  return (
    <footer id="contact" className="no-print border-t border-line">
      <div className="mx-auto max-w-4xl px-5 py-12">
        <h2 className="font-display text-2xl font-medium">Say hello</h2>
        <p className="mt-3 max-w-xl text-secondary text-soft">
          The best way to reach me is LinkedIn — or read more of my thinking on Medium.
        </p>
        <div className="mt-5 flex gap-4">
          <a
            href={hero.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-accent px-5 py-2 text-caption font-medium text-white transition-colors hover:bg-accent-deep"
          >
            LinkedIn
          </a>
          <a
            href={hero.links.medium}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-line bg-card px-5 py-2 text-caption font-medium transition-colors hover:border-accent"
          >
            Medium
          </a>
        </div>
        <p className="mt-10 text-caption text-soft">
          {/* TODO: link "open source" to the public repo once it exists */}©{' '}
          {new Date().getFullYear()} Christy Rounds · Built with React, Tailwind, and Claude Code
        </p>
      </div>
    </footer>
  )
}
