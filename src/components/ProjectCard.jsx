import { LuArrowRight } from 'react-icons/lu'
import { Link } from '../lib/router.jsx'
import { BlockDiagram, Picture, Status } from './ui.jsx'

export default function ProjectCard({ project: p, wide }) {
  return (
    <Link to={`/projects/${p.id}`} className={`group rise block ${wide ? 'items-center gap-14 border-y border-line py-10 md:col-span-2 md:grid md:grid-cols-[7fr_5fr]' : ''}`}>
      <div className="relative aspect-4/3 overflow-hidden rounded-lg border border-line bg-panel">
        {p.cover ? <Picture name={p.cardCover || p.cover} alt="" className="shot h-full w-full object-cover" /> : <BlockDiagram flow={p.flow} compact />}
        <span aria-hidden="true" className="absolute right-4 bottom-4 grid size-12 place-items-center rounded-full bg-lime text-[#101211] transition-transform group-hover:translate-x-1"><LuArrowRight /></span>
      </div>
      <div className={wide ? 'max-md:mt-6' : 'mt-6'}>
        <div className="flex flex-wrap items-center gap-x-6 text-soft"><span className="font-mono text-sm">{p.category}</span><Status>{p.status}</Status></div>
        <h3 className={`mt-3 group-hover:text-accent ${wide ? 'text-5xl lg:text-6xl' : 'text-4xl'}`}>{p.title}</h3>
        <p className="mt-4 max-w-lg text-soft">{p.summary}</p>
      </div>
    </Link>
  )
}
