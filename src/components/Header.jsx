import { useEffect, useState } from 'react'
import { LuMenu, LuMoon, LuSun, LuX } from 'react-icons/lu'
import { Link, useRouter } from '../lib/router.jsx'
import { profile } from '../data/profile.js'

const nav = [['/projects', 'Projects'], ['/about', 'About'], ['/skills', 'Skills'], ['/experience', 'Experience'], ['/achievements', 'Achievements']]
const icon = 'grid size-11 place-items-center rounded-full border border-line hover:border-accent'

export default function Header() {
  const { route } = useRouter()
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState(() => document.documentElement.dataset.mode || 'dark')
  useEffect(() => {
    document.documentElement.dataset.mode = mode
    try { localStorage.setItem('mode', mode) } catch { /* storage is optional */ }
  }, [mode])
  useEffect(() => {
    if (!open) return
    const close = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', close)
    return () => removeEventListener('keydown', close)
  }, [open])
  const links = (items, cls) => items.map(([to, label]) => {
    const on = route?.path.startsWith(to)
    return <Link key={to} to={to} aria-current={on ? 'page' : undefined} onClick={() => setOpen(false)} className={`${cls} ${on ? 'text-accent' : 'hover:text-accent'}`}>{label}</Link>
  })
  return (
    <header className={`sticky top-3 z-40 mx-auto w-[min(1120px,calc(100%-24px))] rounded-[22px] border border-line bg-panel ${route?.page === 'home' ? 'dark-zone text-ink' : ''}`}>
      <div className="progress" aria-hidden="true" />
      <div className="flex min-h-16 items-center gap-6 pr-3 pl-6">
        <Link to="/" onClick={() => setOpen(false)} className="mr-auto inline-flex min-h-11 items-center font-display text-[26px] whitespace-nowrap">{profile.name}</Link>
        <nav aria-label="Main" className="hidden gap-6 lg:flex">{links(nav, 'inline-flex min-h-11 items-center text-[15px]')}</nav>
        <div className="flex gap-2">
          <Link to="/contact" className="btn min-h-11 text-[15px] max-sm:hidden">Let’s talk</Link>
          <button className={icon} onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} theme`}>{mode === 'dark' ? <LuSun /> : <LuMoon />}</button>
          <button className={`${icon} lg:hidden`} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <LuX /> : <LuMenu />}</button>
        </div>
      </div>
      {open && <nav id="menu" aria-label="Mobile" className="grid border-t border-line px-6 pb-4 lg:hidden">{links([...nav, ['/contact', 'Contact']], 'flex min-h-14 items-center border-b border-line font-display text-3xl last:border-0')}</nav>}
    </header>
  )
}
