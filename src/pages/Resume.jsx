import Nav from '../components/Nav.jsx'
import { resume } from '../content/resume.js'

export default function Resume() {
  const { name, title, location, links, summary, experience, education, skills } = resume
  return (
    <>
      <Nav />
      <main className="resume mx-auto max-w-3xl bg-card px-8 py-12 print:max-w-none print:px-0 print:py-0">
        <header>
          <h1 className="font-display text-3xl font-medium">{name}</h1>
          <p className="mt-1 text-secondary">{title}</p>
          <p className="mt-1 text-caption text-soft">
            {location} · {links.linkedin.replace('https://www.', '')} ·{' '}
            {links.medium.replace('https://', '')}
          </p>
        </header>

        <section className="mt-8">
          <h2 className="border-b border-line pb-1 text-small font-semibold tracking-widest uppercase">
            Summary
          </h2>
          <p className="mt-3 text-small">{summary}</p>
        </section>

        <section className="mt-8">
          <h2 className="border-b border-line pb-1 text-small font-semibold tracking-widest uppercase">
            Experience
          </h2>
          {experience.map(({ company, role, period, summary: roleSummary, bullets }) => (
            <div key={company} className="mt-4">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-small font-semibold">
                  {role} — {company}
                </h3>
                <span className="shrink-0 text-caption text-soft">{period}</span>
              </div>
              <p className="mt-1 text-small text-soft">{roleSummary}</p>
              <ul className="mt-2 ml-5 list-disc space-y-1">
                {bullets.map((bullet, i) => (
                  <li key={i} className="text-small">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-8">
          <h2 className="border-b border-line pb-1 text-small font-semibold tracking-widest uppercase">
            Education
          </h2>
          {education.map(({ school, detail, period }) => (
            <p key={school} className="mt-3 text-small">
              {school} — {detail} <span className="text-soft">({period})</span>
            </p>
          ))}
        </section>

        <section className="mt-8">
          <h2 className="border-b border-line pb-1 text-small font-semibold tracking-widest uppercase">
            Skills
          </h2>
          <p className="mt-3 text-small">{skills.join(' · ')}</p>
        </section>
      </main>
    </>
  )
}
