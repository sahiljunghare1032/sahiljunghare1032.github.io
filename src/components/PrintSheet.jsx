import { profile } from '../data/profile.js'
import { Picture } from './ui.jsx'

// One A4 page for interviews. Hidden on screen, used only when printing.
export default function PrintSheet({ project: p }) {
  const block = (title, body) => body && <section><h2>{title}</h2>{body}</section>
  const list = (items) => items?.length ? <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul> : null
  return (
    <div className="sheet" aria-hidden="true">
      <header><div><div className="sheet-title">{p.title}</div><p>{p.category}, {p.status.toLowerCase()}{p.date && `, ${p.date}`}{p.statusNote && `. ${p.statusNote}`}</p></div><p><b>{profile.name}</b><br />{profile.email}<br />{profile.siteUrl.replace('https://', '')}</p></header>
      <div className="sheet-top"><div><p className="sheet-lead">{p.summary}</p><p>{p.overview}</p>{block('Problem', <p>{p.problem}</p>)}</div>{p.cover && <Picture name={p.cover} alt="" eager />}</div>
      {block('System', <p>{p.flow.map((c) => c.map(([n]) => n).join(' and ')).join('  →  ')}</p>)}
      <div className="sheet-cols">
        {p.features && block('Built and planned', list(p.features.map(([x, s]) => `${x}: ${s === 'done' ? 'built and tested' : 'planned'}`)))}
        {block('Hardware', list(p.hardware))}
        {block('Communication', list(p.protocols))}
        {block('Testing', list(p.testing))}
        {block('Limitations', list(p.limitations))}
        {block('Next steps', list(p.future))}
      </div>
      {p.challenges && block('Engineering challenges', <dl>{p.challenges.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>)}
      {p.github && <footer>Source files: {p.github.replace('https://', '')}</footer>}
    </div>
  )
}
