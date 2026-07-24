import { useState } from 'react'
import { Link } from 'react-router-dom'
import Nav from '../components/Nav.jsx'
import Footer from '../components/Footer.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { hero } from '../content/hero.js'
import { experience, moreExperience, education } from '../content/experience.js'
import { journey } from '../content/journey.js'
import { practice } from '../content/practice.js'
import { projects } from '../content/projects.js'
import { roam } from '../content/roam.js'
import { writing } from '../content/writing.js'

function SectionHeading({ children }) {
  return (
    <h2 className="text-caption font-semibold tracking-widest text-accent-deep uppercase">
      {children}
    </h2>
  )
}

export default function Home() {
  const [showAllRoles, setShowAllRoles] = useState(false)
  const timeline = showAllRoles ? [...experience, ...moreExperience] : experience
  return (
    <>
      <Nav />
      <main>
        {/* Hero: deep-teal band, white text, photo */}
        <section
          id="about"
          className="scroll-mt-20"
          style={{ background: 'linear-gradient(135deg, #1e3238 0%, #2b6777 100%)' }}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-10 px-8 py-16 lg:flex-row lg:items-center">
            <div className="lg:w-3/5">
              <p className="text-caption font-semibold tracking-widest text-seafoam-light uppercase">
                {hero.location}
              </p>
              <h1 className="mt-3 font-display text-6xl font-semibold tracking-tight text-white">
                {hero.name}
              </h1>
              <p className="mt-3 font-display text-2xl font-medium text-seafoam-light">
                {hero.title}
              </p>
              <p className="mt-5 max-w-xl text-body text-mist">{hero.tagline}</p>
              <div className="mt-7 flex gap-4">
                <a
                  href={hero.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-white px-5 py-2 text-caption font-semibold text-ink transition-colors hover:bg-chip"
                >
                  LinkedIn
                </a>
                <a
                  href={hero.links.medium}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-mist/50 px-5 py-2 text-caption font-medium text-white transition-colors hover:border-seafoam-light hover:text-seafoam-light"
                >
                  Medium
                </a>
              </div>
            </div>
            <div className="lg:w-2/5">
              {/* LinkedIn photo is 200px — displayed small to stay crisp. TODO: swap in a higher-res headshot to go bigger. */}
              <img
                src="/images/christy.jpg"
                alt="Christy Rounds"
                width="240"
                height="240"
                className="mx-auto w-60 rounded-3xl ring-2 ring-white/25"
              />
            </div>
          </div>
        </section>

        {/* Writing strip — personal thought leadership, surfaced right after the intro */}
        <section id="writing" className="scroll-mt-20 bg-band-blue/45">
          <div className="mx-auto max-w-6xl px-8 py-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <p className="shrink-0 text-caption font-semibold tracking-widest text-accent-deep uppercase lg:w-32">
                Writing
              </p>
              <div className="flex flex-1 flex-col gap-4 sm:flex-row">
                {writing.map(({ title, outlet, date, url }) => (
                  <a
                    key={title}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-between gap-4 rounded-2xl border border-line bg-card px-5 py-4 transition-colors hover:border-accent"
                  >
                    <span>
                      <span className="block font-display text-small font-medium">{title}</span>
                      <span className="mt-0.5 block text-caption text-soft">
                        {outlet} · {date}
                      </span>
                    </span>
                    <span className="shrink-0 text-caption font-medium text-accent-deep">
                      Read →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* My journey — narrative POV (content pending the interview session) */}
        <section id="journey" className="mx-auto max-w-6xl scroll-mt-20 px-8 pt-14">
          <SectionHeading>{journey.kicker}</SectionHeading>
          <h2 className="mt-2 max-w-2xl font-display text-3xl font-semibold tracking-tight">
            {journey.heading}
          </h2>
          <div className="mt-5 max-w-2xl space-y-4">
            {journey.paragraphs.map((p, i) => (
              <p key={i} className="text-body text-soft">
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* Experience + in-practice case studies */}
        <section id="experience" className="mx-auto max-w-6xl scroll-mt-20 px-8 py-14">
          <div className="flex flex-col gap-12 lg:flex-row">
            <div className="lg:w-3/5">
              <SectionHeading>Experience</SectionHeading>
              <ol className="mt-6 space-y-8 border-l border-line pl-6">
                {timeline.map(({ company, role, period, summary, bullets }) => (
                  <li key={company} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-2 -left-[1.85rem] h-2.5 w-2.5 rounded-full bg-accent"
                    />
                    <h3 className="font-display text-xl font-medium">
                      {role} · {company}
                    </h3>
                    <p className="text-caption text-soft">{period}</p>
                    <p className="mt-1 max-w-xl text-secondary text-soft">{summary}</p>
                    <ul className="mt-2 space-y-1">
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
              <button
                onClick={() => setShowAllRoles(!showAllRoles)}
                className="mt-6 text-caption font-medium text-accent-deep underline decoration-line underline-offset-2 hover:decoration-accent"
              >
                {showAllRoles ? 'View fewer roles ↑' : 'View earlier roles ↓'}
              </button>
              <div className="mt-8">
                {education.map(({ school, detail, period }) => (
                  <p key={school} className="text-small text-soft">
                    {school} · {detail} · {period}
                  </p>
                ))}
              </div>
            </div>
            <div className="lg:w-2/5">
              <SectionHeading>In practice</SectionHeading>
              <div className="mt-6 space-y-5">
                {practice.map(({ photoPlaceholder, title, text }) => (
                  <div
                    key={title}
                    className="overflow-hidden rounded-2xl border border-line bg-card"
                  >
                    <div className="flex h-32 items-center justify-center bg-band-blue/60 text-caption text-soft">
                      {photoPlaceholder}
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-small font-medium">{title}</h3>
                      <p className="mt-2 text-caption text-soft">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* AI builder work: Roam feature + horizontal project scroller */}
        <section id="work" className="scroll-mt-20 bg-chip/70">
          <div className="mx-auto max-w-6xl px-8 py-14">
            <SectionHeading>AI builder work</SectionHeading>
            <div className="mt-6 flex flex-col gap-6 rounded-2xl border border-line bg-card p-6 lg:flex-row">
              <div className="flex min-h-40 items-center justify-center rounded-xl bg-chip text-caption text-soft lg:w-2/5">
                Roam screenshot
              </div>
              <div className="py-2 lg:w-3/5">
                <p className="text-caption font-semibold tracking-widest text-accent-deep uppercase">
                  {roam.kicker}
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium">{roam.name}</h3>
                <p className="mt-2 text-secondary text-soft">{roam.tagline}</p>
                <div className="mt-4 flex flex-wrap gap-4">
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
                    className="self-center text-caption font-medium text-accent-deep underline decoration-line underline-offset-2 hover:decoration-accent"
                  >
                    Visit Roam →
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-8 text-caption font-medium text-soft">More builds — scroll →</p>
            <div className="mt-3 -mx-8 flex snap-x gap-5 overflow-x-auto px-8 pb-4">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
