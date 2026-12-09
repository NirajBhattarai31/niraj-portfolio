import { Mail } from 'lucide-react'
import { profile } from '../data/content'
import Section from './Section'
import Socials from './Socials'

// No backend: submitting opens the visitor's email app with the message filled in.
export default function Contact() {
  const send = (e) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const subject = encodeURIComponent(`Portfolio message from ${d.get('name')}`)
    const body = encodeURIComponent(`${d.get('message')}\n\n${d.get('name')}\n${d.get('email')}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }
  const field = 'mt-1.5 w-full rounded-md border border-line bg-panel px-3 py-2 text-strong placeholder:text-mute'
  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
        <div className="space-y-5">
          <p className="max-w-sm leading-relaxed">I am open to Junior DevOps opportunities. The quickest way to reach me is by email.</p>
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 text-strong hover:text-accent"><Mail size={18} aria-hidden="true" />{profile.email}</a>
          <Socials />
        </div>
        <form onSubmit={send} className="space-y-4">
          <label className="block text-sm">Name<input name="name" required autoComplete="name" className={field} /></label>
          <label className="block text-sm">Your email<input name="email" type="email" required autoComplete="email" className={field} /></label>
          <label className="block text-sm">Message<textarea name="message" required rows="4" className={field} /></label>
          <button type="submit" className="btn btn-primary">Send message</button>
          <p className="text-xs text-mute">This opens your email app with the message ready to send.</p>
        </form>
      </div>
    </Section>
  )
}
