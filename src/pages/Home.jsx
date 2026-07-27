import { useState } from 'react'
import Nav from '../components/Nav.jsx'
import Footer from '../components/Footer.jsx'
import {
  ButtonPair,
  Frame,
  Label,
  Meta,
  PrimaryButton,
  SecondaryButton,
  Section,
  Status,
  Tag,
} from '../components/ui.jsx'
import { hero } from '../content/hero.js'
import { experience, moreExperience, education } from '../content/experience.js'
import { journey } from '../content/journey.js'
import { projects } from '../content/projects.js'
import { proof } from '../content/proof.js'
import { roam } from '../content/roam.js'
import { writing } from '../content/writing.js'

/* Shared focus treatment: rows and cells lose the browser default once they
   take a hover fill, so every interactive element restates it explicitly. */
const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:-outline-offset-2'
/* Guide: hover transitions are 150ms, background and color only. */
const HOVER_ROW = `transition-colors duration-150 hover:bg-rowhover ${FOCUS}`

export default function Home() {
  const [showAllRoles, setShowAllRoles] = useState(false)
  const timeline = showAllRoles ? [...experience, ...moreExperience] : experience

  return (
    <>
      <Nav />
      <main>
        <Frame>
          {/* ---------------------------------------------------------- *
           * Hero — not a numbered section. Sits between the nav's 2px
           * ink rule and Writing's hairline. White ground; copy spans 8,
           * portrait spans 4. Rises once on load (600ms).
           * ---------------------------------------------------------- */}
          <section className="rise grid grid-cols-1 lg:grid-cols-12">
            <div className="px-6 py-14 lg:col-span-8 lg:py-20 lg:pr-12 lg:pl-6">
              <Meta>{hero.location}</Meta>
              <h1 className="mt-5 text-hero text-ink">
                {hero.name}
                {/* Same 86px hero type; the softer ink separates the role line
                    from the name without breaking the type scale. */}
                <span className="mt-2 block text-soft">{hero.title}</span>
              </h1>
              <p className="mt-7 max-w-[54ch] text-lede text-deep">
                {hero.tagline}
              </p>
              <div className="mt-9">
                <ButtonPair>
                  <PrimaryButton href={hero.links.linkedin}>LinkedIn</PrimaryButton>
                  <SecondaryButton href={hero.links.medium}>Medium</SecondaryButton>
                </ButtonPair>
              </div>
            </div>
            {/* Photo well: chip fill, square, no radius, no ring. */}
            <div className="flex items-center justify-center bg-chip px-6 py-12 lg:col-span-4 lg:border-l lg:border-line">
              <img
                src="/images/christy.jpg"
                alt="Christy Rounds"
                width="240"
                height="240"
                className="h-60 w-60 max-w-full object-cover"
              />
            </div>
          </section>

          {/* ---------------------------------------------------------- *
           * 01 Writing
           * ---------------------------------------------------------- */}
          {/* Rail `context` is left empty except on Proof, where the line comes
              from content. Inventing a line here would be writing new copy. */}
          <Section id="writing" number="01" label="Writing" flush>
            <ol>
              {writing.map(({ title, outlet, date, summary, url }, i) => (
                <li key={title} className={i > 0 ? 'border-t border-line' : ''}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className={`block px-6 py-9 ${HOVER_ROW}`}
                  >
                    <h3 className="text-essay text-ink">{title}</h3>
                    <p className="mt-3">
                      <Meta>
                        {outlet} — {date}
                      </Meta>
                    </p>
                    <p className="mt-3 max-w-[62ch] text-body text-soft">{summary}</p>
                  </a>
                </li>
              ))}
            </ol>
          </Section>

          {/* ---------------------------------------------------------- *
           * 02 Journey — carries the 2px ink rule that the guide places
           * UNDER the Writing section (one of three major breaks).
           * ---------------------------------------------------------- */}
          <Section id="journey" number="02" label={journey.kicker} majorRule>
            <h2 className="max-w-[22ch] text-h2 text-ink">{journey.heading}</h2>
            <div className="mt-6 max-w-[68ch] space-y-5">
              {journey.paragraphs.map((paragraph, i) => (
                <p key={i} className="text-body text-soft">
                  {paragraph}
                </p>
              ))}
            </div>
          </Section>

          {/* ---------------------------------------------------------- *
           * 03 Experience — 36px/24px rows, h3 left, mono meta right.
           * ---------------------------------------------------------- */}
          <Section id="experience" number="03" label="Experience" flush>
            <ol>
              {timeline.map(({ company, role, period, summary, bullets }, i) => (
                <li
                  key={`${company}-${role}`}
                  className={`px-6 py-9 ${i > 0 ? 'border-t border-line' : ''} transition-colors duration-150 hover:bg-rowhover`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <h3 className="text-h3 text-ink">{role}</h3>
                    <Meta>
                      {company} / {period}
                    </Meta>
                  </div>
                  <p className="mt-3 max-w-[68ch] text-body text-soft">{summary}</p>
                  {bullets.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {bullets.map((bullet, j) => (
                        <li key={j} className="flex gap-3 text-bullet text-quiet">
                          <span aria-hidden="true" className="shrink-0 text-seafoam">
                            →
                          </span>
                          <span className="max-w-[68ch]">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>

            {/* Toggle as a full-width mono row cell. */}
            <button
              type="button"
              onClick={() => setShowAllRoles((open) => !open)}
              aria-expanded={showAllRoles}
              className={`block w-full border-t border-line px-6 py-5 text-left font-mono text-tag uppercase text-accent ${HOVER_ROW}`}
            >
              {showAllRoles ? 'View fewer roles ↑' : 'View earlier roles ↓'}
            </button>

            {/* Education — a final quiet row. */}
            <div className="border-t border-line px-6 py-6">
              <Label className="block text-muted">Education</Label>
              {education.map(({ school, detail, period }) => (
                <p key={school} className="mt-3 text-bullet text-soft">
                  {school} — {detail}{' '}
                  <Meta>{period}</Meta>
                </p>
              ))}
            </div>
          </Section>

          {/* ---------------------------------------------------------- *
           * 04 Proof — shared cell borders, no gaps.
           * ---------------------------------------------------------- */}
          <Section id="proof" number="04" label={proof.kicker} context={proof.context} flush>
            {/* The 1px overhang is clipped so outer cells sit flush with the
                rail and the page frame — shared edges, never doubled. */}
            <div className="overflow-hidden">
              <ol className="-mr-px -mb-px grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {proof.metrics.map(({ value, label, note }) => (
                  <li
                    key={label}
                    className="border-r border-b border-line px-6 py-9 transition-colors duration-150 hover:bg-rowhover"
                  >
                    <div className="text-metric text-ink">{value}</div>
                    <Label className="mt-4 block text-soft">{label}</Label>
                    <p className="mt-3 text-bullet text-muted">{note}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Section>

          {/* ---------------------------------------------------------- *
           * 05 Builds — Roam feature cell, then build rows.
           * ---------------------------------------------------------- */}
          <Section id="builds" number="05" label="Builds" flush>
            <div className="bg-chip px-6 py-10">
              <Label className="block text-accent">{roam.kicker}</Label>
              <h3 className="mt-4 text-h2 text-ink">{roam.name}</h3>
              <p className="mt-4 max-w-[58ch] text-lede text-deep">
                {roam.tagline}
              </p>
              <div className="mt-8">
                <ButtonPair>
                  <PrimaryButton to="/work/roam">Read the case study</PrimaryButton>
                  <SecondaryButton href={roam.liveUrl}>Visit Roam</SecondaryButton>
                </ButtonPair>
              </div>
            </div>

            <ol className="border-t border-line">
              {projects.map(({ id, name, tag, description, stack, liveUrl }, i) => {
                const row = (
                  <div className="grid grid-cols-1 gap-y-3 px-6 py-9 lg:grid-cols-[240px_1fr_200px] lg:items-baseline lg:gap-x-8">
                    <span className="text-body font-medium text-ink">{name}</span>
                    <span>
                      <span className="block text-bullet text-muted">{description}</span>
                      <span className="mt-3 flex flex-wrap gap-2">
                        {stack.map((item) => (
                          <Tag key={item}>{item}</Tag>
                        ))}
                      </span>
                    </span>
                    <span className="lg:text-right">
                      <Status live={tag === 'Live'}>{tag}</Status>
                    </span>
                  </div>
                )
                return (
                  <li key={id} className={i > 0 ? 'border-t border-line' : ''}>
                    {liveUrl ? (
                      <a
                        href={liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`block ${HOVER_ROW}`}
                      >
                        {row}
                      </a>
                    ) : (
                      row
                    )}
                  </li>
                )
              })}
            </ol>
          </Section>
        </Frame>
      </main>
      <Footer />
    </>
  )
}
