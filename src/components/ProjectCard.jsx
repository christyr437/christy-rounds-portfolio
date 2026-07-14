export default function ProjectCard({ project }) {
  const { name, tag, description, facts, stack, liveUrl } = project
  return (
    <article className="flex flex-col rounded-2xl border border-line bg-card p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-display text-xl font-medium">{name}</h3>
        <span
          className={`shrink-0 rounded-full px-3 py-0.5 text-caption font-medium ${
            tag === 'Live' ? 'bg-accent/10 text-accent-deep' : 'bg-line/60 text-soft'
          }`}
        >
          {tag}
        </span>
      </div>
      <p className="mt-2 text-secondary text-soft">{description}</p>
      <ul className="mt-4 flex-1 space-y-2">
        {facts.map((fact) => (
          <li key={fact} className="flex gap-2 text-small">
            <span aria-hidden="true" className="mt-0.5 text-accent">
              —
            </span>
            {fact}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-line px-2.5 py-0.5 text-caption text-soft"
            >
              {item}
            </span>
          ))}
        </div>
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            className="text-caption font-medium text-accent-deep underline decoration-line underline-offset-2 hover:decoration-accent"
          >
            Visit →
          </a>
        )}
      </div>
    </article>
  )
}
