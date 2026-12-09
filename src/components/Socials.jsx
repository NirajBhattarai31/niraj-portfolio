import { profile } from '../data/content'
import { GithubIcon, LinkedinIcon } from './Icons'

export default function Socials() {
  const link = 'text-mute transition-colors hover:text-strong'
  return (
    <ul className="flex items-center gap-4">
      <li><a className={link} href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><GithubIcon /></a></li>
      <li><a className={link} href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><LinkedinIcon /></a></li>
    </ul>
  )
}
