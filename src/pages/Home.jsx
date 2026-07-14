import { Link } from 'react-router-dom'
import Nav from '../components/Nav.jsx'
import Footer from '../components/Footer.jsx'
import Section from '../components/Section.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { hero, highlights } from '../content/hero.js'
import { experience, education, skills } from '../content/experience.js'
import { projects } from '../content/projects.js'
import { roam } from '../content/roam.js'
import { writing } from '../content/writing.js'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="mx-auto max-w-4xl px-5 pt-20 pb-10">
          <p className="text-caption font-semibold tracking-widest text-accent-deep uppercase">
            {hero.location}
          </p>
          <h1 className="mt-3 font-display text-5xl font-medium tracking-tight text-balance">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-body text-soft">{hero.tagline}</p>
        </section>

        {/* Highlights strip */}
        <section className="mx-auto max-w-4xl px-5 pb-4">
          <div className="grid gap-4 sm:grid-cols-3">
            {highlights.map(({ label, text }) => (
              <div key={label} className="rounded-2xl border border-line bg-card p-5">
                <h2 className="text-small font-semibold">{label}</h2>
                <p className="mt-2 text-small text-soft">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Flagship: Roam */}
        <Section id="work" kicker={roam.kicker} title={roam.name}>
          <div className="rounded-2xl border border-line bg-card p-8">
            <p className="max-w-2xl text-body">{roam.tagline}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                to="/work/roam"
                className="rounded-full bg-accent px-5 py-2 text-caption font-medium text-white transition-colors hover:bg-accent-deep"
              >
                Read the case study
              </Link>
              <a
                href={roam.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="text-caption font-medium text-accent-deep underline decoration-line underline-offset-2 hover:decoration-accent"
              >
                Visit Roam →
              </a>
            </div>
          </div>
        </Section>

        {/* Project cards */}
        <Section kicker="More builds" title="The rest of the portfolio">
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" kicker="Experience" title="Where I've led">
          <ol className="space-y-8 border-l border-line pl-6">
            {experience.map(({ company, role, period, summary, bullets }) => (
              <li key={company} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-[1.85rem] h-2.5 w-2.5 rounded-full bg-accent"
                />
                <h3 className="font-display text-xl font-medium">
                  {role} · {company}
                </h3>
                <p className="text-caption text-soft">{period}</p>
                <p className="mt-2 max-w-2xl text-secondary">{summary}</p>
                <ul className="mt-3 space-y-1.5">
                  {bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-2 text-small text-soft">
                      <span aria-hidden="true" className="text-accent">
                        —
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-small font-semibold">Education</h3>
              {education.map(({ school, detail, period }) => (
                <p key={school} className="mt-2 text-small text-soft">
                  {school} · {detail} · {period}
                </p>
              ))}
            </div>
            <div>
              <h3 className="text-small font-semibold">Skills</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-line bg-card px-2.5 py-0.5 text-caption text-soft"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Writing */}
        <Section id="writing" kicker="Writing" title="Thinking out loud">
          <div className="space-y-5">
            {writing.map(({ title, outlet, date, summary, url }) => (
              <a
                key={title}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="block rounded-2xl border border-line bg-card p-6 transition-colors hover:border-accent"
              >
                <h3 className="font-display text-xl font-medium">{title}</h3>
                <p className="mt-1 text-caption text-soft">
                  {outlet} · {date}
                </p>
                <p className="mt-2 max-w-2xl text-secondary text-soft">{summary}</p>
              </a>
            ))}
          </div>
        </Section>
      </main>
      <Footer />
    </>
  )
}
