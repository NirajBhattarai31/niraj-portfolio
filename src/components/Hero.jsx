import { Download } from 'lucide-react'
import { profile } from '../data/content'
import Socials from './Socials'

// A compact, honest snapshot of the stack, written like a config file.
const snapshot = [
  ['containers', '[docker, compose, nginx]'],
  ['os', 'ubuntu'],
  ['vcs', '[git, github]'],
  ['cloud', 'aws  # fundamentals'],
  ['learning', '[terraform, ansible, actions]'],
]

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-5xl items-center gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <h1 className="settle text-4xl font-semibold tracking-tight text-strong sm:text-5xl">{profile.name}</h1>
        <p className="settle mt-3 text-lg text-accent" style={{ animationDelay: '.1s' }}>{profile.title}</p>
        <p className="settle mt-6 max-w-xl text-lg leading-relaxed" style={{ animationDelay: '.2s' }}>{profile.intro}</p>
        <div className="settle mt-8 flex flex-wrap gap-3" style={{ animationDelay: '.3s' }}>
          <a href="#projects" className="btn btn-primary">View My Projects</a>
          <a href={import.meta.env.BASE_URL + profile.cvFile} download className="btn btn-ghost"><Download size={16} aria-hidden="true" />Download CV</a>
        </div>
        <div className="settle mt-8" style={{ animationDelay: '.4s' }}><Socials /></div>
      </div>
      <figure className="settle rounded-lg border border-line bg-panel p-5 font-mono text-sm" style={{ animationDelay: '.35s' }} aria-label="Snapshot of my stack">
        <figcaption className="mb-4 text-xs text-mute">stack.yml</figcaption>
        <dl className="space-y-1.5">
          {snapshot.map(([k, v]) => (
            <div key={k} className="flex gap-3"><dt className="text-accent">{k}:</dt><dd className="text-body">{v}</dd></div>
          ))}
        </dl>
      </figure>
    </section>
  )
}
