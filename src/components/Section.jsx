export default function Section({ id, kicker, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-4xl scroll-mt-20 px-5 py-14">
      {kicker && (
        <p className="text-caption font-semibold tracking-widest text-accent-deep uppercase">
          {kicker}
        </p>
      )}
      {title && <h2 className="mt-2 font-display text-3xl font-medium">{title}</h2>}
      <div className="mt-6">{children}</div>
    </section>
  )
}
