import { education } from '../data/content'
import Section from './Section'

export default function Education() {
  return (
    <Section id="education" title="Education">
      <ul className="space-y-8">
        {education.map((e) => (
          <li key={e.degree} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-6">
            <p className="text-sm text-mute sm:pt-1">{e.period}</p>
            <div>
              <h3 className="font-semibold text-strong">{e.degree}</h3>
              <p className="text-accent">{e.school}</p>
              <p className="mt-2 max-w-prose leading-relaxed">{e.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
