import { LuArrowRight, LuArrowUpRight, LuPlay, LuPrinter } from 'react-icons/lu'
import { byId, projects } from '../data/projects.js'
import { Link } from '../lib/router.jsx'
import { BlockDiagram, DRAFT, Missing, Picture, Status } from '../components/ui.jsx'
import Gallery from '../components/Gallery.jsx'
import PrintSheet from '../components/PrintSheet.jsx'

// Printing is blocked inside embedded previews, so the button is left out there.
const CAN_PRINT = import.meta.env.VITE_ROUTER !== 'hash'

const List = ({ items }) => <ul className="grid gap-2">{items.map((x) => <li key={x} className="grid grid-cols-[14px_1fr] gap-2"><i aria-hidden="true" className="mt-[.65em] size-1.5 bg-accent" />{x}</li>)}</ul>

function Section({ title, value, wide, children }) {
  const has = Array.isArray(value) ? value.length : value
  if (!has && !DRAFT) return null
  return <section className={`grid gap-4 border-t border-line py-10 ${wide ? '' : 'lg:grid-cols-[4fr_8fr] lg:gap-10'}`}><h2 className="text-3xl sm:text-4xl">{title}</h2><div className="max-w-none">{has ? children : <Missing>{title.toLowerCase()}</Missing>}</div></section>
}
const Text = ({ children }) => <p className="max-w-[68ch] text-lg">{children}</p>

export default function Project({ id }) {
  const p = byId[id]
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  return (
    <article>
      <PrintSheet project={p} />
      <div className={`wrap grid items-center gap-10 py-12 sm:py-16 ${p.cover ? 'lg:grid-cols-2' : ''}`}>
        <div>
          <Link to="/projects" className="link -mt-3">All projects</Link>
          <h1 className="mt-4 text-[clamp(46px,6.4vw,92px)]">{p.title}</h1>
          <p className="mt-5 max-w-2xl text-xl text-soft">{p.summary}</p>
          <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2"><Status>{p.status}</Status><span className="font-mono text-sm">{p.category}</span>{p.date && <span className="font-mono text-sm">{p.date}</span>}</div>
          {p.statusNote && <p className="mt-3 text-soft">{p.statusNote}</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            {p.github ? <a className="btn btn-main" href={p.github} target="_blank" rel="noreferrer">Code on GitHub<LuArrowUpRight aria-hidden="true" /></a> : <Missing>GitHub repository link</Missing>}
            {p.video ? <a className="btn" href={p.video} target="_blank" rel="noreferrer"><LuPlay aria-hidden="true" />Watch the demo</a> : <Missing>demonstration video link</Missing>}
            {CAN_PRINT && <button className="btn" onClick={() => print()}><LuPrinter aria-hidden="true" />Print one-page summary</button>}
          </div>
        </div>
        {p.cover && <Picture name={p.cover} alt={p.images[0][1]} eager className="aspect-4/3 w-full rounded border border-line object-cover" />}
      </div>
      <div className="wrap pb-16">
        <Section title="System architecture" value={p.flow} wide><div className="rounded border border-line bg-panel p-5 sm:p-8"><BlockDiagram flow={p.flow} /></div></Section>
        <Section title="Overview" value={p.overview}><Text>{p.overview}</Text></Section>
        <Section title="Problem" value={p.problem}><Text>{p.problem}</Text></Section>
        <Section title="Objectives" value={p.objectives}><List items={p.objectives || []} /></Section>
        {p.features && <Section title="Built and planned" value={p.features}><ul className="border-t border-line">{p.features.map(([x, s]) => <li key={x} className="flex flex-wrap items-center justify-between gap-x-6 border-b border-line py-3"><span>{x}</span>{s === 'done' ? <span className="font-mono text-sm text-accent">Built and tested</span> : <span className="font-mono text-sm text-soft">Planned</span>}</li>)}</ul></Section>}
        <Section title="Hardware" value={p.hardware}><ul className="grid gap-x-10 border-t border-line sm:grid-cols-2">{(p.hardware || []).map((x) => <li key={x} className="border-b border-line py-2.5">{x}</li>)}</ul></Section>
        <Section title="Circuit and PCB" value={p.circuit}><Text>{p.circuit}</Text></Section>
        <Section title="Firmware and software" value={p.firmware}><Text>{p.firmware}</Text></Section>
        <Section title="Communication" value={p.protocols}><List items={p.protocols || []} /></Section>
        <Section title="Engineering challenges" value={p.challenges}><dl className="grid gap-7">{(p.challenges || []).map(([q, a]) => <div key={q}><dt className="text-lg font-semibold">{q}</dt><dd className="mt-1 max-w-[68ch] text-soft">{a}</dd></div>)}</dl></Section>
        <Section title="Testing and results" value={p.testing}><List items={p.testing || []} /></Section>
        <Section title="Limitations" value={p.limitations}><List items={p.limitations || []} /></Section>
        <Section title="Future improvements" value={p.future}><List items={p.future || []} /></Section>
        <Section title="Photographs and drawings" value={p.images} wide><Gallery images={p.images} /></Section>
      </div>
      <Link to={`/projects/${next.id}`} className="block border-t border-line bg-panel hover:text-accent"><span className="wrap flex items-center justify-between gap-6 py-10"><span><span className="text-soft">Next project</span><strong className="block font-display text-4xl font-normal sm:text-6xl">{next.title}</strong></span><LuArrowRight aria-hidden="true" className="size-8 shrink-0" /></span></Link>
    </article>
  )
}
