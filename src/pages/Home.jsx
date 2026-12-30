import { LuArrowRight } from 'react-icons/lu'
import { profile } from '../data/profile.js'
import { projects } from '../data/projects.js'
import { achievements } from '../data/experience.js'
import { Link } from '../lib/router.jsx'
import { Mark, Picture, Status } from '../components/ui.jsx'
import CircuitBoard from '../components/CircuitBoard.jsx'
import Explorer from '../components/Explorer.jsx'
import Rail from '../components/Rail.jsx'
import ContactLinks, { ResumeButton } from '../components/ContactLinks.jsx'

const [first, last] = profile.name.split(' ')
const panels = projects.filter((p) => p.fact)
const others = projects.filter((p) => !p.fact)

export default function Home() {
  return (
    <>
      <Rail />
      <section id="top" className="hero dark-zone relative -mt-20 overflow-hidden bg-bg text-ink">
        <CircuitBoard />
        <div className="hero-person"><Picture name="sahil-portrait" alt={`Portrait of ${profile.name}`} eager className="h-full w-auto max-w-none" /></div>
        <div className="hero-shade" aria-hidden="true" />
        <p className="hero-note absolute top-32 left-[max(5vw,18px)] max-w-60 text-[15px] text-soft"><span className="text-ink">{profile.role}</span><br />{profile.education.college}</p>
        <Link to="/projects" className="link hero-note absolute top-32 right-[max(5vw,18px)] max-w-64 text-right text-[15px] font-normal">Embedded hardware, robotics and PCB design<LuArrowRight aria-hidden="true" className="shrink-0" /></Link>
        <div className="relative flex w-full flex-col items-center px-4 pb-14 text-center">
          <h1 className="hero-name">{first} <em>{last}</em></h1>
          <p className="mt-6 max-w-xl text-lg sm:text-xl">{profile.headline}<span className="mt-1 block text-base text-soft sm:text-lg">{profile.subtitle}</span></p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/projects" className="btn btn-main">Explore my work<LuArrowRight aria-hidden="true" /></Link>
            <Link to="/contact" className="btn">Start a conversation</Link>
            <ResumeButton />
          </div>
        </div>
      </section>

      <section id="do" className="zone"><div className="wrap">
        <p className="rise mb-24 max-w-5xl font-display text-[clamp(32px,4.4vw,64px)] leading-[1.12] text-balance">{profile.intro}</p>
        <Mark right="Pick one to see it">What I do</Mark>
        <Explorer />
      </div></section>

      <section id="work" className="zone"><div className="wrap">
        <Mark right="Hardware, firmware, robotics">Selected work</Mark>
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8"><h2 className="h2">Off the screen. <em className="block">Onto the bench.</em></h2><p className="max-w-xs text-soft">Boards I designed, soldered and programmed, with notes on what works and what is still open.</p></div>
        <div>{panels.map((p, i) => (
          <Link key={p.id} to={`/projects/${p.id}`} className="stack-item group" style={{ '--n': i }}>
            <div className="flex flex-col p-7 sm:p-10">
              <div className="flex flex-wrap gap-x-6 text-soft"><span className="font-mono text-sm">{p.category}</span><Status>{p.status}</Status></div>
              <h3 className="mt-5 text-5xl group-hover:text-accent xl:text-6xl">{p.title}</h3>
              <p className="mt-4 text-soft">{p.summary}</p>
              <p className="mt-auto flex items-end justify-between gap-6 pt-10"><span><b className="block font-display text-6xl leading-none font-normal text-accent xl:text-7xl">{p.fact[0]}</b><span className="mt-2 block text-[15px]">{p.fact[1]}</span></span><span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-full bg-lime text-xl text-[#101211] transition-transform group-hover:translate-x-1"><LuArrowRight /></span></p>
            </div>
            <div className="relative min-h-72 overflow-hidden max-[899px]:order-first"><Picture name={p.cardCover || p.cover} alt="" className="shot absolute inset-0 h-full w-full object-cover" /></div>
          </Link>))}</div>
        <ul className="mt-20 border-t border-line">{others.map((p) => (
          <li key={p.id}><Link to={`/projects/${p.id}`} className="group flex flex-wrap items-center gap-x-8 gap-y-1 border-b border-line py-6 hover:text-accent">
            <span className="w-full font-display text-3xl leading-tight sm:text-4xl md:mr-auto md:w-auto">{p.title}</span><span className="font-mono text-sm text-soft md:w-36">{p.category}</span><span className="text-soft md:w-32"><Status>{p.status}</Status></span><LuArrowRight aria-hidden="true" className="size-6 transition-transform group-hover:translate-x-1 max-md:ml-auto" /></Link></li>))}</ul>
        <Link to="/projects" className="btn mt-10">All projects<LuArrowRight aria-hidden="true" /></Link>
      </div></section>

      <Link to="/projects/digital-oscilloscope" className="dark-zone group relative flex min-h-[min(640px,86vh)] items-end overflow-hidden bg-bg text-ink">
        <Picture name="dso-wide" alt="The finished oscilloscope showing a live waveform" className="shot absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
        <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#080a09] via-[#080a09]/55 to-transparent" />
        <span className="wrap relative flex flex-wrap items-end justify-between gap-6 pb-12"><span className="h2 max-w-4xl font-display leading-none">A live signal, on an instrument <em>I built.</em></span><span className="link">Read how it works<LuArrowRight aria-hidden="true" /></span></span>
      </Link>

      <section id="tested" className="zone"><div className="wrap">
        <Mark right="From the DriveGuard test report">Tested</Mark>
        <div className="grid items-end gap-10 lg:grid-cols-[7fr_5fr]">
          <p className="font-display text-[clamp(120px,23vw,340px)] leading-[.74] tracking-tighter">16<span className="text-accent">/16</span></p>
          <div className="rise"><h2 className="text-4xl sm:text-5xl">Automated tests passed. <em>Limits written down.</em></h2><p className="mt-5 text-soft">All six output devices also responded on the bench. The full wireless system still needs a recorded end-to-end test, and the case study says so.</p><Link to="/projects/driveguard" className="link mt-3">Read the DriveGuard case study<LuArrowRight aria-hidden="true" /></Link></div>
        </div>
        <dl className="mt-20 grid border-t border-line sm:grid-cols-2">{[[projects.length, 'projects documented on this site'], [projects.filter((p) => p.github).length, 'of them with public source files on GitHub']].map(([n, t]) => (
          <div key={t} className="flex flex-row-reverse items-center justify-end gap-6 border-b border-line py-6 sm:border-0"><dt className="max-w-56 text-soft">{t}</dt><dd className="font-display text-7xl leading-none">{n}</dd></div>))}</dl>
      </div></section>

      <section id="year" className="zone border-t border-line bg-panel"><div className="wrap">
        <h2 className="h2 rise">One board <em>led to another.</em></h2>
        <ol className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">{profile.journey.map(([date, text, id]) => (
          <li key={date} className="relative border-t border-accent pt-6"><i aria-hidden="true" className="absolute -top-[5px] left-0 size-2.5 rounded-full bg-accent" /><span className="font-mono text-sm text-soft">{date}</span><h3 className="mt-3 text-3xl">{text}</h3><Link to={`/projects/${id}`} className="link mt-2">Read more</Link></li>))}</ol>
        <div className="mt-24 grid gap-10 lg:grid-cols-[4fr_8fr]"><h2 className="text-4xl sm:text-5xl">Recognition and training</h2><ul className="border-t border-line">{achievements.map((a) => (
          <li key={a.title} className="flex flex-wrap items-baseline justify-between gap-x-8 border-b border-line py-5"><span className="font-display text-3xl leading-tight">{a.title}</span><span className="text-soft">{a.place || a.type}</span></li>))}</ul></div>
      </div></section>

      <section id="contact-me" className="zone glow"><div className="wrap">
        <Mark right="Roles, collaboration, freelance">Contact</Mark>
        <h2 className="rise max-w-5xl text-[clamp(54px,9.5vw,140px)] leading-[.95]">Let’s build something <em>that works.</em></h2>
        <div className="mt-16 max-w-4xl"><ContactLinks /></div>
      </div></section>
    </>
  )
}
