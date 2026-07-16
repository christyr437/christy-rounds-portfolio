export default function ProjectCard({ project }) {
  const { name, tag, description, stack, liveUrl } = project
  return (
    <article className="flex w-80 shrink-0 snap-start flex-col rounded-2xl border border-line bg-card p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-display text-lg font-medium">{name}</h3>
        <span
          className={`shrink-0 rounded-full px-3 py-0.5 text-caption font-medium ${
            tag === 'Live' ? 'bg-chip text-accent-deep' : 'bg-line/60 text-soft'
          }`}
        >
          {tag}
        </span>
      </div>
      <p className="mt-2 flex-1 text-small text-soft">{description}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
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
            className="shrink-0 text-caption font-medium text-accent-deep underline decoration-line underline-offset-2 hover:decoration-accent"
          >
            Visit →
          </a>
        )}
      </div>
    </article>
  )
}
