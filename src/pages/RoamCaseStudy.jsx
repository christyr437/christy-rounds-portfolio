import { Link } from 'react-router-dom'
import Nav from '../components/Nav.jsx'
import Footer from '../components/Footer.jsx'
import {
  ButtonPair,
  Frame,
  Label,
  Meta,
  PrimaryButton,
  Section,
  SecondaryButton,
} from '../components/ui.jsx'
import { roam } from '../content/roam.js'

/**
 * Roam case study — "Structural" system (STYLE-GUIDE.md).
 *
 * Header mirrors the home hero: rail label + number on the left 3 columns,
 * headline/lede/buttons on the right 9. Each content section is a numbered
 * ui.jsx <Section>, so the left rail stays the page's spine (principle 4).
 *
 * Headline size: `text-hero` (86px). Roam is the flagship case study and this
 * is the page's only h1, so it gets the hero scale rather than h2 — index.css
 * already steps it down to 56px below lg and 42px below sm.
 */
export default function RoamCaseStudy() {
  return (
    <>
      <Nav />
      <Frame>
        <main>
          {/* Breadcrumb: mono metadata, per "mono means metadata". */}
          <div className="border-b border-line px-6 py-4">
            <Link
              to="/"
              className="inline-block text-muted transition-colors duration-150 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Meta className="text-inherit">← Portfolio / Work</Meta>
            </Link>
          </div>

          <header className="grid grid-cols-1 border-b border-line lg:grid-cols-12">
            <div className="px-6 py-10 lg:col-span-3 lg:border-r lg:border-line lg:py-12">
              <div className="font-mono text-label text-seafoam">00</div>
              <Label className="mt-2 block text-ink">{roam.kicker}</Label>
            </div>
            <div className="px-6 py-10 lg:col-span-9 lg:py-12 lg:pr-6 lg:pl-10">
              <h1 className="text-hero text-ink">{roam.name}</h1>
              <p className="mt-6 max-w-[46ch] text-lede text-deep">
                {roam.tagline}
              </p>
              <div className="mt-8">
                <ButtonPair>
                  <PrimaryButton href={roam.liveUrl}>Visit Roam</PrimaryButton>
                  <SecondaryButton to="/">Back to portfolio</SecondaryButton>
                </ButtonPair>
              </div>
            </div>
          </header>

          {roam.sections.map(({ id, heading, body, items }, i) => (
            <Section
              key={id}
              id={id}
              number={String(i + 1).padStart(2, '0')}
              label={heading}
            >
              <p className="max-w-[62ch] text-body text-soft">{body}</p>

              {items && (
                // Bordered cells sharing edges — the grid supplies top/left,
                // each cell supplies right/bottom, so no doubled hairlines.
                <div className="mt-8 grid grid-cols-1 border-t border-l border-line sm:grid-cols-2">
                  {items.map(({ name, text }) => (
                    <div
                      key={name}
                      className="border-r border-b border-line px-6 py-7 transition-colors duration-150 hover:bg-rowhover"
                    >
                      <h3 className="text-h3 text-ink">{name}</h3>
                      <p className="mt-3 text-body text-soft">{text}</p>
                    </div>
                  ))}
                </div>
              )}
            </Section>
          ))}
        </main>
      </Frame>
      <Footer />
    </>
  )
}
