import Nav from '../components/Nav.jsx'
import Footer from '../components/Footer.jsx'
import { ButtonPair, Frame, Label, Meta, PrimaryButton, Section, Tag } from '../components/ui.jsx'
import { resume } from '../content/resume.js'
import { fullHistory } from '../content/experience.js'

/**
 * Print-first resume — "Structural" system (STYLE-GUIDE.md).
 *
 * This route is the PDF: `window.print()` is the export path, so every
 * decoration has a print fallback.
 *   - Nav and Footer carry `no-print` already; the print button adds its own.
 *   - Hairlines are `--line` on screen but darken under `print:` so they
 *     survive on paper (light greys often drop out).
 *   - The seafoam `→` bullet marker goes ink in print for the same reason,
 *     and because seafoam is a screen accent, not an ink colour.
 *   - The 12-column rail collapses automatically in print: paper is narrower
 *     than the `lg` breakpoint, so each section stacks label-over-content.
 */

/** Hairline colour pair reused on every rule: soft on screen, readable on paper. */
const HAIRLINE = 'border-line print:border-[#8a9aa0]'

function Bullets({ items }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((text) => (
        <li
          key={text}
          className="grid grid-cols-[1.25rem_1fr] text-bullet text-quiet print:text-ink"
        >
          <span aria-hidden="true" className="text-seafoam print:text-ink">
            →
          </span>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  )
}

export default function Resume() {
  const { name, title, location, links, summary, education, skills } = resume

  return (
    <>
      <Nav />
      <Frame className="print:max-w-none print:border-x-0">
        <main>
          <header
            className={`grid grid-cols-1 border-b ${HAIRLINE} lg:grid-cols-12`}
          >
            <div
              className={`px-6 py-10 lg:col-span-3 lg:border-r lg:py-12 ${HAIRLINE} print:py-6`}
            >
              <div className="font-mono text-label text-seafoam print:text-ink">00</div>
              <Label className="mt-2 block text-ink">Resume</Label>
            </div>
            <div className="px-6 py-10 lg:col-span-9 lg:py-12 lg:pr-6 lg:pl-10 print:py-6">
              <h1 className="text-h2 text-ink">{name}</h1>
              <p className="mt-3 text-lede text-deep print:text-ink">{title}</p>
              <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                <Meta className="text-muted print:text-ink">{location}</Meta>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent transition-colors duration-150 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent print:text-ink"
                >
                  <Meta className="text-inherit">
                    {links.linkedin.replace('https://www.', '')}
                  </Meta>
                </a>
                <a
                  href={links.medium}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent transition-colors duration-150 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent print:text-ink"
                >
                  <Meta className="text-inherit">
                    {links.medium.replace('https://', '')}
                  </Meta>
                </a>
              </p>

              {/* Export path. Framed like a ButtonPair; hidden on paper. */}
              <div className="no-print mt-8">
                <ButtonPair>
                  <PrimaryButton onClick={() => window.print()}>
                    Print / Save as PDF
                  </PrimaryButton>
                </ButtonPair>
              </div>
            </div>
          </header>

          <Section id="summary" number="01" label="Summary" className="print:border-t-[#8a9aa0]">
            <p className="max-w-[62ch] text-body text-soft print:text-ink">{summary}</p>
          </Section>

          <Section
            id="experience"
            number="02"
            label="Experience"
            className="print:border-t-[#8a9aa0]"
          >
            <div className="space-y-10">
              {fullHistory.map(({ company, roles }) => (
                <section key={company} className="break-inside-avoid">
                  <h3 className={`border-b pb-2 ${HAIRLINE}`}>
                    <Meta className="text-ink">{company}</Meta>
                  </h3>
                  <div className="mt-5 space-y-7">
                    {roles.map(({ role, period, bullets }) => (
                      <article key={role} className="break-inside-avoid">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                          <h4 className="text-h3 text-ink">{role}</h4>
                          <Meta className="text-muted print:text-ink">{period}</Meta>
                        </div>
                        <Bullets items={bullets} />
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </Section>

          <Section
            id="education"
            number="03"
            label="Education"
            className="print:border-t-[#8a9aa0]"
          >
            <div className="space-y-5">
              {education.map(({ school, detail, period }) => (
                <div
                  key={school}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1"
                >
                  <h3 className="text-h3 text-ink">{school}</h3>
                  <Meta className="text-muted print:text-ink">{period}</Meta>
                  <p className="w-full text-body text-soft print:text-ink">{detail}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="skills" number="04" label="Skills" className="print:border-t-[#8a9aa0]">
            <ul className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li key={skill}>
                  <Tag>{skill}</Tag>
                </li>
              ))}
            </ul>
          </Section>
        </main>
      </Frame>
      <Footer />
    </>
  )
}
