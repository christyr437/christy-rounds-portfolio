import { hero } from '../content/hero.js'
import { ButtonPair, Label, Meta, PrimaryButton, SecondaryButton } from './ui.jsx'

export default function Footer() {
  return (
    // 2px ink rule above the footer is one of the three major breaks.
    <footer id="contact" className="no-print border-t-2 border-t-ink bg-ink">
      <div className="mx-auto grid w-full max-w-page grid-cols-1 lg:grid-cols-12">
        <div className="px-6 py-12 lg:col-span-3 lg:border-r lg:border-white/12">
          <div className="font-mono text-label text-ondark-accent">06</div>
          <Label className="mt-2 block text-white">Contact</Label>
        </div>
        <div className="px-6 py-12 lg:col-span-9 lg:pl-10">
          <h2 className="text-h2 text-white">Say hello</h2>
          <p className="mt-4 max-w-[46ch] text-lede text-ondark-body">
            The best way to reach me is LinkedIn — or read more of my thinking on Medium.
          </p>
          {/* Same primitives as the rest of the site; `onDark` swaps only the
              colours the ink ground requires (frame, fills, focus ring). */}
          <div className="mt-8">
            <ButtonPair onDark>
              <PrimaryButton onDark href={hero.links.linkedin}>
                LinkedIn
              </PrimaryButton>
              <SecondaryButton onDark href={hero.links.medium}>
                Medium
              </SecondaryButton>
            </ButtonPair>
          </div>
          <p className="mt-14">
            <Meta className="text-white/45">
              © {new Date().getFullYear()} Christy Rounds — Built with React, Tailwind, and
              Claude Code
            </Meta>
          </p>
        </div>
      </div>
    </footer>
  )
}
