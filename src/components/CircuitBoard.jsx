// The drawn circuit board behind the portrait. Signals run along some traces.
// A bus is a set of parallel traces: points on the first one, a step for each point.
const buses = [
  { n: 8, at: [[372, 372], [470, 372], [610, 232], [990, 232], [1130, 372], [1236, 372]], step: [[0, 15], [0, 15], [0, 15], [0, 15], [0, 15], [0, 15]] },
  { n: 7, at: [[205, 326], [205, 190], [120, 105], [120, -10]], step: [[16, 0], [16, 0], [16, 0], [16, 0]] },
  { n: 6, at: [[128, 385], [70, 385], [-10, 305]], step: [[0, 16], [0, 16], [0, 16]] },
  { n: 7, at: [[205, 574], [205, 690], [300, 785], [300, 910]], step: [[16, 0], [16, 0], [16, 0], [16, 0]] },
  { n: 4, at: [[478, 118], [410, 118], [350, 58], [350, -10]], step: [[0, 18], [0, 18], [18, 0], [18, 0]] },
  { n: 4, at: [[562, 118], [640, 118], [700, 58], [700, -10]], step: [[0, 18], [0, 18], [-18, 0], [-18, 0]] },
  { n: 4, at: [[1038, 118], [960, 118], [900, 58], [900, -10]], step: [[0, 18], [0, 18], [18, 0], [18, 0]] },
  { n: 4, at: [[1122, 118], [1190, 118], [1250, 58], [1250, -10]], step: [[0, 18], [0, 18], [-18, 0], [-18, 0]] },
  { n: 7, at: [[1444, 372], [1510, 372], [1610, 272]], step: [[0, 18], [0, 18], [0, 18]] },
  { n: 6, at: [[1292, 556], [1292, 680], [1190, 782], [1190, 910]], step: [[17, 0], [17, 0], [17, 0], [17, 0]] },
  { n: 5, at: [[372, 500], [520, 500], [640, 620], [640, 910]], step: [[0, 14], [0, 14], [-14, 0], [-14, 0]] },
  { n: 5, at: [[1236, 500], [1080, 500], [960, 620], [960, 910]], step: [[0, 14], [0, 14], [14, 0], [14, 0]] },
]
const traces = buses.flatMap(({ n, at, step }, b) => Array.from({ length: n }, (_, i) => ({ id: `${b}-${i}`, on: (i * 3 + b) % 9 === 0, k: b * 3 + i, d: 'M' + at.map(([x, y], j) => `${x + step[j][0] * i} ${y + step[j][1] * i}`).join('L') })))
const run = (n, f) => Array.from({ length: n }, (_, i) => f(i))
const passives = [[430, 300, 0], [430, 325, 0], [66, 560, 0], [66, 590, 0], [420, 650, 1], [450, 650, 1], [1160, 300, 0], [1160, 325, 0], [1500, 250, 1], [1530, 600, 0], [1530, 630, 0], [1120, 640, 1], [1090, 640, 1], [810, 60, 1], [780, 60, 1]]
const vias = [[610, 300], [990, 300], [470, 440], [1130, 440], [560, 40], [1040, 40], [40, 160], [60, 700], [110, 760], [160, 700], [1440, 720], [1490, 770], [1550, 710], [1550, 120], [1490, 80], [520, 760], [1080, 760], [760, 170], [800, 190], [840, 170], [450, 200], [1150, 200]]
const silk = { fill: '#9fb8a6', fontFamily: 'JetBrains Mono, monospace', textAnchor: 'middle' }

export default function CircuitBoard() {
  return (
    <svg className="hero-pcb" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="mask" cx="50%" cy="34%" r="75%"><stop stopColor="#14271d" /><stop offset=".5" stopColor="#0c1712" /><stop offset="1" stopColor="#080a09" /></radialGradient>
        <linearGradient id="can" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8b9490" /><stop offset="1" stopColor="#4a524e" /></linearGradient>
        <pattern id="weave" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0h8M0 0v8" stroke="#fff" strokeOpacity=".022" /></pattern>
      </defs>
      <rect width="1600" height="900" fill="url(#mask)" /><rect width="1600" height="900" fill="url(#weave)" />
      <g fill="none" stroke="#24402f" strokeWidth="3.5" strokeLinejoin="round">{traces.map((t) => <path key={t.id} d={t.d} />)}</g>
      <g fill="none" stroke="#a3e635" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{traces.filter((t) => t.on).map((t) => <path key={t.id} className="pulse" pathLength="100" d={t.d} style={{ '--t': `${9 + (t.k % 5) * 1.5}s`, '--d': `${-(t.k % 7) * 1.9}s` }} />)}</g>
      <g opacity=".42">
      {vias.map(([x, y]) => <g key={`${x}-${y}`}><circle cx={x} cy={y} r="8" fill="#c49a45" /><circle cx={x} cy={y} r="3.6" fill="#07130c" /></g>)}
      {passives.map(([x, y, v]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y})${v ? ' rotate(90)' : ''}`}><rect x="-17" y="-8" width="34" height="16" rx="1.5" fill="#b9bfbb" /><rect x="-9" y="-8" width="18" height="16" fill={(x + y) % 3 ? '#1a1d1b' : '#8d6a45'} /></g>)}
      {/* microcontroller */}
      <g fill="#b9bfbb">{run(12, (i) => <g key={i}><rect x="128" y={363 + i * 15.6} width="20" height="7" /><rect x="352" y={363 + i * 15.6} width="20" height="7" /><rect y="326" x={161 + i * 15.6} width="7" height="20" /><rect y="554" x={161 + i * 15.6} width="7" height="20" /></g>)}</g>
      <rect x="144" y="342" width="212" height="216" rx="5" fill="#131715" /><path d="M144 347a5 5 0 0 1 5-5h202a5 5 0 0 1 5 5v3H144z" fill="#39413d" /><circle cx="166" cy="366" r="6" fill="#2b322e" />
      <text x="250" y="446" fontSize="25" {...silk}>STM32F407</text><text x="250" y="474" fontSize="16" {...silk} fill="#6f8577">ZET6</text>
      {/* wireless module */}
      <g fill="#c49a45">{run(12, (i) => <g key={i}><rect x="1236" y={366 + i * 15.4} width="14" height="9" /><rect x="1430" y={366 + i * 15.4} width="14" height="9" /></g>)}{run(8, (i) => <rect key={i} y="544" x={1276 + i * 17} width="9" height="14" />)}</g>
      <rect x="1244" y="262" width="192" height="288" rx="4" fill="#121614" /><path d="M1268 334v-50h22v34h22v-34h22v34h22v-34h22v34h22v-34" fill="none" stroke="#c49a45" strokeWidth="6" />
      <rect x="1258" y="346" width="164" height="188" rx="5" fill="url(#can)" /><path d="M1258 351a5 5 0 0 1 5-5h154a5 5 0 0 1 5 5v2h-164z" fill="#c3cac6" /><text x="1340" y="450" fontSize="28" {...silk} fill="#151917">ESP32</text>
      {/* bridge and flash */}
      {[[520, 'SC18IS606'], [1080, 'W25Q16']].map(([x, name]) => <g key={name}><g fill="#b9bfbb">{run(4, (i) => <g key={i}><rect x={x - 44} y={113 + i * 18} width="14" height="9" /><rect x={x + 30} y={113 + i * 18} width="14" height="9" /></g>)}</g><rect x={x - 33} y="102" width="66" height="86" rx="3" fill="#131715" /><path d={`M${x - 33} 105a3 3 0 0 1 3-3h60a3 3 0 0 1 3 3v2h-66z`} fill="#39413d" /><circle cx={x - 22} cy="116" r="4" fill="#2b322e" /><text x={x} y="218" fontSize="14" {...silk}>{name}</text></g>)}
      {/* crystal and capacitors */}
      <rect x="400" y="560" width="78" height="32" rx="16" fill="url(#can)" /><text x="439" y="616" fontSize="13" {...silk}>8 MHz</text>
      {[[1500, 500], [70, 480]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="30" fill="#1a1f1c" /><circle cx={x} cy={y} r="24" fill="url(#can)" /><path d={`M${x - 24} ${y}a24 24 0 0 1 14-22v44a24 24 0 0 1-14-22z`} fill="#1a1f1c" /></g>)}
      </g>
    </svg>
  )
}
