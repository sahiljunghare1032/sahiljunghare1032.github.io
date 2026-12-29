// npm run check: lists what is still blank and stops on broken references.
import { existsSync } from 'node:fs'
import { profile } from '../src/data/profile.js'
import { projects, byId } from '../src/data/projects.js'
import { skills } from '../src/data/skills.js'
import { experience, achievements } from '../src/data/experience.js'

const blank = [], broken = []
for (const k of ['email', 'github', 'linkedin', 'resume']) if (!profile[k]) blank.push(`Profile: ${k}`)
if (!profile.education.years) blank.push('Education: years')
if (profile.resume && !existsSync(`public/${profile.resume}`)) broken.push(`Resume file not found: ${profile.resume}`)
for (const p of projects) {
  if (!['Completed', 'Ongoing', 'Planned'].includes(p.status)) broken.push(`${p.title}: status must be Completed, Ongoing or Planned`)
  for (const k of ['github', 'video', 'images', 'circuit', 'firmware', 'challenges', 'testing', 'limitations', 'future']) if (!p[k]?.length) blank.push(`${p.title}: ${k}`)
  for (const [i] of p.images) if (!existsSync(`public/images/${i}.webp`)) broken.push(`${p.title}: missing image ${i}`)
}
const refs = [...skills.flatMap((s) => s.items.flatMap((i) => i[1])), ...profile.journey.map((j) => j[2]), ...experience.map((e) => e.project).filter(Boolean)]
for (const id of refs) if (!byId[id]) broken.push(`Unknown project id: ${id}`)
for (const e of experience) { if (!e.dates) blank.push(`${e.company}: dates`); if (!e.points.length) blank.push(`${e.company}: responsibilities`) }
for (const a of achievements) if (!a.year) blank.push(`${a.title}: year`)
console.log(`Still blank (hidden on the live site):\n${blank.map((b) => `  - ${b}`).join('\n') || '  none'}`)
if (broken.length) { console.error(`\nMust fix:\n${broken.map((b) => `  - ${b}`).join('\n')}`); process.exit(1) }
