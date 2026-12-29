import { LuCable, LuCircuitBoard, LuCodeXml, LuCpu, LuSettings, LuTerminal, LuWrench } from 'react-icons/lu'
import { skills } from '../data/skills.js'
import { byId } from '../data/projects.js'
import { Link } from '../lib/router.jsx'
import { PageHead } from '../components/ui.jsx'

const icons = { cpu: LuCpu, board: LuCircuitBoard, code: LuCodeXml, cable: LuCable, wrench: LuWrench, settings: LuSettings, terminal: LuTerminal }
export default function Skills() {
  return (
    <>
      <PageHead title="Skills">What I work with, and the projects where I used it.</PageHead>
      <div className="wrap pb-20">{skills.map((s) => { const Icon = icons[s.icon]; return (
        <section key={s.group} className="grid gap-4 border-t border-line py-10 lg:grid-cols-[4fr_8fr] lg:gap-10">
          <h2 className="flex items-start gap-3 text-3xl sm:text-4xl"><Icon aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />{s.group}</h2>
          <ul className="border-t border-line lg:border-t-0">{s.items.map(([name, ids]) => (
            <li key={name} className="grid items-center gap-x-6 border-b border-line py-2 sm:grid-cols-[15rem_1fr]"><strong className="font-semibold">{name}</strong><span className="flex flex-wrap gap-x-5">{ids.map((id) => <Link key={id} to={`/projects/${id}`} className="link text-[15px] font-medium">{byId[id].title}</Link>)}</span></li>))}</ul>
        </section>) })}</div>
    </>
  )
}
