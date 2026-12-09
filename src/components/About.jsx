import { profile } from '../data/content'
import Section from './Section'

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-8 md:grid-cols-[1.6fr_1fr]">
        <div className="max-w-prose space-y-4 leading-relaxed">
          {profile.about.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div>
          <h3 className="font-medium text-strong">Areas of interest</h3>
          <ul className="mt-3 space-y-2 text-mute">
            {profile.interests.map((i) => <li key={i} className="border-l-2 border-line pl-3">{i}</li>)}
          </ul>
        </div>
      </div>
    </Section>
  )
}
