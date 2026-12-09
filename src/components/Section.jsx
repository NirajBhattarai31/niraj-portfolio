export default function Section({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <h2 id={`${id}-title`} className="text-2xl font-semibold tracking-tight text-strong sm:text-3xl">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  )
}
