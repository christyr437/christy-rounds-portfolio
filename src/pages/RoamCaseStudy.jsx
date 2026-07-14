import Nav from '../components/Nav.jsx'
import Footer from '../components/Footer.jsx'
import { roam } from '../content/roam.js'

export default function RoamCaseStudy() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-caption font-semibold tracking-widest text-accent-deep uppercase">
          {roam.kicker}
        </p>
        <h1 className="mt-3 font-display text-4xl font-medium tracking-tight">{roam.name}</h1>
        <p className="mt-4 text-body text-soft">{roam.tagline}</p>
        <a
          href={roam.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-block text-caption font-medium text-accent-deep underline decoration-line underline-offset-2 hover:decoration-accent"
        >
          Visit Roam →
        </a>

        {roam.sections.map(({ id, heading, body, items }) => (
          <section key={id} className="mt-12">
            <h2 className="font-display text-2xl font-medium">{heading}</h2>
            <p className="mt-3 text-secondary">{body}</p>
            {items && (
              <div className="mt-6 space-y-4">
                {items.map(({ name, text }) => (
                  <div key={name} className="rounded-2xl border border-line bg-card p-6">
                    <h3 className="text-small font-semibold">{name}</h3>
                    <p className="mt-2 text-small text-soft">{text}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </main>
      <Footer />
    </>
  )
}
