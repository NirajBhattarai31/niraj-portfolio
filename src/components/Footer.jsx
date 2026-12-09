import { profile } from '../data/content'
import Socials from './Socials'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-mute">&copy; {new Date().getFullYear()} {profile.name}</p>
        <Socials />
      </div>
    </footer>
  )
}
