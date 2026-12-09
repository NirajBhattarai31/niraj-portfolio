import { ExternalLink } from 'lucide-react'
import { profile, projects } from '../data/content'
import Section from './Section'
import Tag from './Tag'
import { GithubIcon } from './Icons'

function ProjectCard({ p, featured }) {
  const link = 'inline-flex items-center gap-2 text-sm text-strong transition-colors hover:text-accent'
  return (
    <article className={`flex flex-col rounded-lg border border-line bg-panel p-6 transition-colors hover:border-mute ${featured ? 'md:col-span-2' : ''}`}>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-lg font-semibold text-strong">{p.name}</h3>
        <p className="text-sm text-mute">{p.year}</p>
      </div>
      <p className="mt-3 leading-relaxed">{p.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <Tag key={t}>{t}</Tag>)}</ul>
      <div className="mt-6 flex flex-wrap gap-5 pt-1">
        <a className={link} href={p.repo || profile.github} target="_blank" rel="noreferrer">
          <GithubIcon size={16} />{p.repo ? 'Source code' : 'GitHub profile'}<span className="sr-only"> for {p.name}</span>
        </a>
        {p.demo && (
          <a className={link} href={p.demo} target="_blank" rel="noreferrer">
            <ExternalLink size={16} aria-hidden="true" />Live demo<span className="sr-only"> of {p.name}</span>
          </a>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => <ProjectCard key={p.name} p={p} featured={i === 0} />)}
      </div>
    </Section>
  )
}
