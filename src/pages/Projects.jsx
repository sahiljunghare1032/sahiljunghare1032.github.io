import { useState } from 'react'
import { categories, projects } from '../data/projects.js'
import { PageHead } from '../components/ui.jsx'
import ProjectCard from '../components/ProjectCard.jsx'

export default function Projects() {
  const [pick, setPick] = useState('All')
  const shown = projects.filter((p) => pick === 'All' || p.category === pick)
  return (
    <>
      <PageHead title={<>Built, wired <em>and tested.</em></>}>Hardware, firmware and robotics work. Each case study says what was built, what was tested and what still needs doing.</PageHead>
      <div className="wrap pb-24">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {['All', ...categories].map((c) => <button key={c} aria-pressed={pick === c} onClick={() => setPick(c)} className={`btn min-h-11 px-4 text-[15px] ${pick === c ? 'btn-main' : ''}`}>{c}</button>)}
        </div>
        <p className="mt-5 text-soft" aria-live="polite">{shown.length} {shown.length === 1 ? 'project' : 'projects'}</p>
        <div className="mt-5 grid gap-6 md:grid-cols-2">{shown.map((p, i) => <ProjectCard key={p.id} project={p} wide={shown.length % 2 === 1 && i === 0} />)}</div>
      </div>
    </>
  )
}
