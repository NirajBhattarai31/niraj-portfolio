import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/content'

const links = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const item = 'text-sm text-mute transition-colors hover:text-strong'
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#top" className="font-semibold text-strong">{profile.name}</a>
        <ul className="hidden gap-7 md:flex">
          {links.map((l) => <li key={l}><a className={item} href={`#${l.toLowerCase()}`}>{l}</a></li>)}
        </ul>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-nav" className="border-t border-line px-6 py-3 md:hidden">
          {links.map((l) => (
            <li key={l}><a className={`${item} block py-2.5`} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a></li>
          ))}
        </ul>
      )}
    </header>
  )
}
