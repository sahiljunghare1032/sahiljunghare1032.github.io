import { useState } from 'react'
import { LuArrowRight } from 'react-icons/lu'
import { byId } from '../data/projects.js'
import { Link } from '../lib/router.jsx'
import { Picture } from './ui.jsx'
import Scope from './Scope.jsx'

const sides = [
  { name: 'Design', image: 'i2c-layout', alt: 'Top layer routing of the I²C to SPI module', tools: 'KiCad, EasyEDA, power supplies, signal conditioning', id: 'i2c-to-spi',
    text: 'I start with the schematic, choose the parts, then place and route the board. On the I²C to SPI module, careful placement kept all signals on one layer over a solid ground plane.' },
  { name: 'Build', image: 'dso-soldering', alt: 'Soldering the oscilloscope board by hand', tools: 'Soldering, bring-up, bench testing', id: 'digital-oscilloscope',
    text: 'I solder the board, power it up and check it on the bench. DriveGuard even has a separate test program just for its lights, buzzer and motor.' },
  { name: 'Program', tools: 'C, C++, STM32 HAL, ESP32, interrupts', id: 'digital-oscilloscope',
    text: 'I write the firmware that samples signals, drives motors and keeps devices talking. This demo imitates my oscilloscope’s screen with a generated signal. Try the controls.' },
]

export default function Explorer() {
  const [on, setOn] = useState(0)
  const s = sides[on]
  return (
    <div className="grid items-start gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
      <div>
        <h2 className="h2">Three sides of <em>one board.</em></h2>
        <div role="group" aria-label="Choose a side" className="mt-10 border-t border-line">
          {sides.map((x, i) => (
            <button key={x.name} aria-pressed={i === on} onClick={() => setOn(i)} className={`flex w-full items-center justify-between border-b border-line py-4 text-left font-display text-4xl transition-colors sm:text-5xl ${i === on ? 'text-ink' : 'text-soft hover:text-ink'}`}>
              {x.name}<span aria-hidden="true" className={`size-3 rounded-full ${i === on ? 'bg-accent' : 'border-2 border-soft'}`} />
            </button>))}
        </div>
      </div>
      <div key={on} className="page">
        {s.image ? <div className="aspect-[8/6] overflow-hidden rounded-3xl border border-line bg-panel"><Picture name={s.image} alt={s.alt} className="h-full w-full object-cover" /></div> : <Scope />}
        <p className="mt-7 max-w-2xl text-lg">{s.text}</p>
        <p className="mt-3 text-soft">{s.tools}</p>
        <Link to={`/projects/${s.id}`} className="link mt-2">See it in {byId[s.id].title}<LuArrowRight aria-hidden="true" /></Link>
      </div>
    </div>
  )
}
