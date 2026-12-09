import { skillGroups } from '../data/content'
import Section from './Section'

const Dot = ({ level }) => (
  <span aria-hidden="true" className={`size-2 rounded-full ${level === 'practical' ? 'bg-accent' : 'border border-mute'}`} />
)

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <p className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-mute">
        <span className="flex items-center gap-2"><Dot level="practical" />Used in my internship and projects</span>
        <span className="flex items-center gap-2"><Dot level="foundational" />Foundational or still learning</span>
      </p>
      <dl className="divide-y divide-line border-y border-line">
        {skillGroups.map((g) => (
          <div key={g.title} className="grid gap-3 py-5 sm:grid-cols-[14rem_1fr]">
            <dt className="font-medium text-strong">{g.title}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {g.items.map(([name, level]) => (
                  <li key={name} className="flex items-center gap-2 rounded-md border border-line bg-panel px-3 py-1.5 text-sm">
                    <Dot level={level} />{name}<span className="sr-only">{level === 'practical' ? ' (used in internship and projects)' : ' (foundational)'}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
