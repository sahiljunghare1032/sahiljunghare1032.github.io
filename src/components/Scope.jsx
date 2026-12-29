import { useEffect, useRef, useState } from 'react'

// A small working oscilloscope screen. The signal is generated here, not recorded.
const HZ = 1000, PEAK = 1
const waves = {
  Sine: (p) => Math.sin(p * 2 * Math.PI),
  Square: (p) => (p % 1 < 0.5 ? 1 : -1),
  Triangle: (p) => 1 - 4 * Math.abs((p % 1) - 0.5),
}

export default function Scope() {
  const canvas = useRef(null)
  const phase = useRef(0.12)
  const [wave, setWave] = useState('Sine')
  const [volts, setVolts] = useState(0.5)
  const [time, setTime] = useState(0.4)
  const [hold, setHold] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const el = canvas.current, c = el.getContext('2d')
    let frame = 0, last = 0, visible = true
    const draw = () => {
      const w = el.clientWidth, h = el.clientHeight, r = Math.min(devicePixelRatio || 1, 2)
      if (el.width !== Math.round(w * r)) { el.width = Math.round(w * r); el.height = Math.round(h * r) }
      c.setTransform(r, 0, 0, r, 0, 0)
      c.fillStyle = '#060b08'; c.fillRect(0, 0, w, h)
      c.lineWidth = 1
      for (let i = 0; i <= 10; i++) { c.strokeStyle = i === 5 ? '#48614f' : '#1b2a20'; c.beginPath(); c.moveTo((w * i) / 10, 0); c.lineTo((w * i) / 10, h); c.stroke() }
      for (let i = 0; i <= 8; i++) { c.strokeStyle = i === 4 ? '#48614f' : '#1b2a20'; c.beginPath(); c.moveTo(0, (h * i) / 8); c.lineTo(w, (h * i) / 8); c.stroke() }
      c.beginPath()
      const cycles = (time * 10 * HZ) / 1000
      for (let x = 0; x <= w; x++) {
        const y = h / 2 - ((waves[wave]((x / w) * cycles + phase.current) * PEAK) / volts) * (h / 8)
        x ? c.lineTo(x, y) : c.moveTo(x, y)
      }
      c.lineJoin = 'round'
      c.strokeStyle = 'rgba(163,230,53,.22)'; c.lineWidth = 9; c.stroke()
      c.strokeStyle = '#a3e635'; c.lineWidth = 2.5; c.stroke()
    }
    const tick = (t) => {
      if (last) phase.current = (phase.current + (t - last) / 5000) % 1
      last = t; draw(); frame = requestAnimationFrame(tick)
    }
    const run = () => { cancelAnimationFrame(frame); last = 0; if (!hold && visible) frame = requestAnimationFrame(tick); else draw() }
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run() })
    const size = new ResizeObserver(draw)
    seen.observe(el); size.observe(el); run()
    return () => { cancelAnimationFrame(frame); seen.disconnect(); size.disconnect() }
  }, [wave, volts, time, hold])

  const pill = (on) => `btn min-h-11 px-4 text-[15px] ${on ? 'btn-main' : ''}`
  return (
    <div className="dark-zone overflow-hidden rounded-2xl border border-line bg-panel text-ink">
      <canvas ref={canvas} role="img" aria-label={`${wave} wave at 1 kilohertz on an oscilloscope grid`} className="block aspect-[5/4] w-full sm:aspect-[8/5]" />
      <div className="grid gap-5 border-t border-line p-5 sm:p-6">
        <p className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-sm text-soft"><span>1.00 kHz</span><span>2.0 V peak to peak</span><span className="text-accent">{hold ? 'Hold' : 'Running'}</span></p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Waveform">
          {Object.keys(waves).map((n) => <button key={n} aria-pressed={wave === n} onClick={() => setWave(n)} className={pill(wave === n)}>{n}</button>)}
          <button aria-pressed={hold} onClick={() => setHold(!hold)} className={`${pill(false)} sm:ml-auto`}>{hold ? 'Run' : 'Hold'}</button>
        </div>
        <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          <label className="grid text-[15px]"><span className="flex justify-between">Volts per division<b className="font-mono text-sm font-normal">{volts.toFixed(2)} V</b></span><input id="volts" type="range" min="0.25" max="2" step="0.05" value={volts} onChange={(e) => setVolts(+e.target.value)} /></label>
          <label className="grid text-[15px]"><span className="flex justify-between">Time per division<b className="font-mono text-sm font-normal">{time.toFixed(2)} ms</b></span><input id="time" type="range" min="0.05" max="1" step="0.05" value={time} onChange={(e) => setTime(+e.target.value)} /></label>
        </div>
      </div>
    </div>
  )
}
