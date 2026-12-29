import { profile } from '../data/profile.js'
import { Link } from '../lib/router.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-panel">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-3 py-8 text-[15px]">
        <p><span className="font-display text-3xl">{profile.name}<span className="text-accent">.</span></span><br /><span className="text-soft">{profile.role}</span></p>
        <p className="flex flex-wrap gap-x-6"><Link to="/projects" className="link">Projects</Link><Link to="/contact" className="link">Contact</Link><a className="link" href={profile.github} target="_blank" rel="noreferrer">GitHub</a></p>
      </div>
    </footer>
  )
}
