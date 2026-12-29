import { experience } from '../data/experience.js'
import { byId } from '../data/projects.js'
import { Link } from '../lib/router.jsx'
import { Missing, PageHead } from '../components/ui.jsx'

export default function Experience() {
  return (
    <>
      <PageHead title="Experience" />
      <div className="wrap pb-24">{experience.map((e) => (
        <section key={e.company} className="grid gap-3 border-t border-line py-10 lg:grid-cols-[6fr_6fr] lg:gap-10">
          <div><h2 className="text-3xl sm:text-4xl">{e.company}</h2><p className="mt-2 text-xl text-accent">{e.role}</p>{e.dates ? <p className="mt-1 font-mono text-sm text-soft">{e.dates}</p> : <Missing>start and end dates</Missing>}</div>
          <div className="grid content-start gap-4">
            {e.points.length ? <ul className="list-disc pl-5">{e.points.map((x) => <li key={x}>{x}</li>)}</ul> : <Missing>responsibilities, once confirmed</Missing>}
            {e.project && <div><p className="text-soft">{e.projectNote}</p><Link to={`/projects/${e.project}`} className="link text-lg">{byId[e.project].title}</Link></div>}
          </div>
        </section>))}</div>
    </>
  )
}
