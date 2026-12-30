import { useEffect, useState } from 'react'

// A circuit trace down the side of the home page, with one pad for each section.
const stops = [['top', 'Top'], ['do', 'What I do'], ['work', 'Projects'], ['tested', 'Testing'], ['year', 'The last year'], ['contact-me', 'Contact']]
export default function Rail() {
  const [now, setNow] = useState('top')
  useEffect(() => {
    const watch = new IntersectionObserver((list) => list.forEach((e) => e.isIntersecting && setNow(e.target.id)), { rootMargin: '-45% 0px -50%' })
    stops.forEach(([id]) => { const el = document.getElementById(id); if (el) watch.observe(el) })
    return () => watch.disconnect()
  }, [])
  return (
    <nav className="rail" aria-label="Sections on this page">{stops.map(([id, name]) => (
      <button key={id} aria-label={name} aria-current={now === id ? 'true' : undefined} onClick={() => document.getElementById(id).scrollIntoView()}><i aria-hidden="true" /><span aria-hidden="true">{name}</span></button>))}</nav>
  )
}
