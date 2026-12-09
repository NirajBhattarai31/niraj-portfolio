import { experience } from '../data/content'
import Section from './Section'
import Tag from './Tag'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experience.map((e) => (
        <article key={e.company} className="rounded-lg border border-line bg-panel p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="text-lg font-semibold text-strong">{e.role}</h3>
            <p className="text-sm text-mute">{e.period}</p>
          </div>
          <p className="mt-1 text-accent">{e.company}, {e.place}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-mute">
            {e.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <ul className="mt-5 flex flex-wrap gap-2">{e.tech.map((t) => <Tag key={t}>{t}</Tag>)}</ul>
        </article>
      ))}
    </Section>
  )
}
