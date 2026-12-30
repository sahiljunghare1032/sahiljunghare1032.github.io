import { LuArrowDown, LuArrowRight, LuPlus } from 'react-icons/lu'
import { profile } from '../data/profile.js'
import { byId, projects } from '../data/projects.js'
import { achievements } from '../data/experience.js'
import { Link } from '../lib/router.jsx'
import { Mark, Picture, Status } from '../components/ui.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import CircuitBoard from '../components/CircuitBoard.jsx'
import Scope from '../components/Scope.jsx'
import ContactLinks, { ResumeButton } from '../components/ContactLinks.jsx'

const facts = [
  [projects.length, 'engineering projects documented'],
  [projects.filter((p) => p.github).length, 'with public source files on GitHub'],
  ['32 × 64', 'millimetre two-layer board designed for a Zoho project'],
]
const steps = [
  ['Circuit and board', 'Design the hardware.', 'I start with the schematic, choose the parts, then place and route the board. On the I²C to SPI module, careful placement kept all signals on one layer over a solid ground plane.', 'KiCad, EasyEDA, power supplies, signal conditioning', 'i2c-to-spi'],
  ['Assembly and bench work', 'Make it real.', 'I solder the board, power it up and check each part by itself before running the whole system. DriveGuard has a separate test program just for its lights, buzzer and motor.', 'Soldering, bring-up, bench testing', 'driveguard'],
  ['Firmware', 'Bring it to life.', 'I write the code that reads sensors, drives motors and keeps devices talking. I keep it reusable, like the PS4 library that drops into any STM32 project as two files.', 'C, C++, STM32 HAL, ESP32, interrupts', 'ps4-stm32-uart'],
]
const [first, last] = profile.name.split(' ')

export default function Home() {
  const [lead, ...rest] = projects
  return (
    <>
      <section className="hero dark-zone relative -mt-20 overflow-hidden bg-bg text-ink">
        <CircuitBoard />
        <div className="hero-person"><Picture name="sahil-portrait" alt={`Portrait of ${profile.name}`} eager className="h-full w-auto max-w-none" /></div>
        <div className="hero-shade" aria-hidden="true" />
        <p className="absolute top-32 left-[max(5vw,18px)] hero-note max-w-60 text-[15px] text-soft"><span className="text-ink">{profile.role}</span><br />{profile.education.college}</p>
        <Link to="/projects" className="link hero-note absolute top-32 right-[max(5vw,18px)] max-w-64 text-right text-[15px] font-normal">Embedded hardware, robotics and PCB design<LuArrowRight aria-hidden="true" className="shrink-0" /></Link>
        <div className="relative flex w-full flex-col items-center px-4 pb-14 text-center">
          <h1 className="hero-name">{first} <em>{last}</em></h1>
          <p className="mt-6 max-w-xl text-lg sm:text-xl">{profile.headline}<span className="mt-1 block text-base text-soft sm:text-lg">{profile.subtitle}</span></p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/projects" className="btn btn-main">Explore my work<LuArrowDown aria-hidden="true" className="-rotate-90" /></Link>
            <Link to="/contact" className="btn">Start a conversation</Link>
            <ResumeButton />
          </div>
        </div>
      </section>

      <section aria-label="Highlights" className="border-y border-line bg-panel"><dl className="wrap grid sm:grid-cols-3">{facts.map(([n, t]) => (
        <div key={t} className="flex flex-col-reverse justify-end border-line py-7 max-sm:border-b max-sm:last:border-0 sm:border-l sm:px-8 sm:first:border-0 sm:first:pl-0"><dt className="mt-2 max-w-64 text-[15px] text-soft">{t}</dt><dd className="font-display text-6xl leading-none">{n}</dd></div>))}</dl></section>

      <section className="zone"><div className="wrap">
        <Mark right="Electronics, from both sides">What I do</Mark>
        <div className="grid items-center gap-12 lg:grid-cols-[6fr_6fr] lg:gap-20">
          <div className="rise">
            <h2 className="h2">I like seeing <em>the signal.</em></h2>
            <p className="mt-8 max-w-lg text-lg">{profile.intro}</p>
            <p className="mt-4 max-w-lg text-soft">I built my own oscilloscope. This demo imitates its screen with a generated signal. Change the wave, stretch the time or hold the trace.</p>
            <Link to="/projects/digital-oscilloscope" className="link mt-6 text-lg">See how the real one works<LuArrowRight aria-hidden="true" /></Link>
          </div>
          <Scope />
        </div>
      </div></section>

      <section className="zone"><div className="wrap">
        <Mark right="Hardware, firmware, robotics">Selected work</Mark>
        <div className="mb-16 flex flex-wrap items-end justify-between gap-8"><h2 className="h2">Off the screen. <em className="block">Onto the bench.</em></h2><p className="max-w-xs text-soft">Boards I designed, soldered and programmed, with notes on what works and what is still open.</p></div>
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2"><ProjectCard project={lead} wide />{rest.slice(0, 2).map((p) => <ProjectCard key={p.id} project={p} />)}</div>
        <ul className="mt-20 border-t border-line">{rest.slice(2).map((p) => (
          <li key={p.id}><Link to={`/projects/${p.id}`} className="group flex flex-wrap items-center gap-x-8 gap-y-1 border-b border-line py-6 hover:text-accent">
            <span className="w-full font-display text-3xl leading-tight sm:text-4xl md:mr-auto md:w-auto">{p.title}</span><span className="font-mono text-sm text-soft md:w-36">{p.category}</span><span className="text-soft md:w-32"><Status>{p.status}</Status></span><LuArrowRight aria-hidden="true" className="size-6 transition-transform group-hover:translate-x-1 max-md:ml-auto" /></Link></li>))}</ul>
        <Link to="/projects" className="btn mt-10">All projects<LuArrowRight aria-hidden="true" /></Link>
      </div></section>

      <section className="zone"><div className="wrap">
        <Mark right="Schematic to firmware">How I build</Mark>
        <div className="grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-24">
          <div className="rise"><h2 className="h2">From schematic <em className="block">to spinning motor.</em></h2><Link to="/skills" className="link mt-8 text-lg">All my skills and tools<LuArrowRight aria-hidden="true" /></Link></div>
          <div className="border-t border-line">{steps.map(([label, title, text, tools, id], i) => (
            <details key={label} name="build" open={i === 0} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7"><span><span className="font-mono text-sm text-soft">{label}</span><span className="mt-1 block font-display text-4xl leading-tight">{title}</span></span><LuPlus aria-hidden="true" className="size-6 shrink-0 text-accent transition-transform group-open:rotate-45" /></summary>
              <div className="pb-8"><p className="max-w-xl text-soft">{text}</p><p className="mt-4">{tools}</p><Link to={`/projects/${id}`} className="link mt-2">See it in {byId[id].title}<LuArrowRight aria-hidden="true" /></Link></div>
            </details>))}</div>
        </div>
      </div></section>

      <section className="zone"><div className="wrap">
        <Mark right="December 2025 to today">The last year</Mark>
        <h2 className="h2 rise">One board <em>led to another.</em></h2>
        <ol className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">{profile.journey.map(([date, text, id]) => (
          <li key={date} className="relative border-t border-accent pt-6"><i aria-hidden="true" className="absolute -top-[5px] left-0 size-2.5 rounded-full bg-accent" /><span className="font-mono text-sm text-soft">{date}</span><h3 className="mt-3 text-3xl">{text}</h3><Link to={`/projects/${id}`} className="link mt-2">Read more</Link></li>))}</ol>
        <div className="mt-24 grid gap-10 lg:grid-cols-[4fr_8fr]"><h2 className="text-4xl sm:text-5xl">Recognition and training</h2><ul className="border-t border-line">{achievements.map((a) => (
          <li key={a.title} className="flex flex-wrap items-baseline justify-between gap-x-8 border-b border-line py-5"><span className="font-display text-3xl leading-tight">{a.title}</span><span className="text-soft">{a.place || a.type}</span></li>))}</ul></div>
      </div></section>

      <section className="zone glow"><div className="wrap">
        <Mark right="Roles, collaboration, freelance">Contact</Mark>
        <h2 className="rise max-w-5xl text-[clamp(54px,9.5vw,140px)] leading-[.95]">Let’s build something <em>that works.</em></h2>
        <div className="mt-16 max-w-4xl"><ContactLinks /></div>
      </div></section>
    </>
  )
}
