import { projects } from './projects.js'
import { profile } from './profile.js'

const n = profile.name
export const routes = [
  { path: '/', page: 'home', title: `${n} | Embedded Hardware Engineer`, description: `${profile.intro}` },
  { path: '/projects', page: 'projects', title: `Projects | ${n}`, description: 'Embedded hardware, robotics, PCB design and firmware projects, with full case studies.' },
  { path: '/about', page: 'about', title: `About | ${n}`, description: profile.about[0] },
  { path: '/skills', page: 'skills', title: `Skills | ${n}`, description: 'Microcontrollers, PCB design, programming and protocols, each linked to the projects that used them.' },
  { path: '/experience', page: 'experience', title: `Experience | ${n}`, description: `Professional experience of ${n}.` },
  { path: '/achievements', page: 'achievements', title: `Achievements | ${n}`, description: `Competitions, training and workshops completed by ${n}.` },
  { path: '/contact', page: 'contact', title: `Contact | ${n}`, description: `Contact ${n} about embedded hardware roles, collaboration and freelance work.` },
  ...projects.map((p) => ({ path: `/projects/${p.id}`, page: 'project', id: p.id, title: `${p.title} | ${n}`, description: p.summary })),
]
