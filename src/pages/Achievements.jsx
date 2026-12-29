import { achievements } from '../data/experience.js'
import { Missing, PageHead } from '../components/ui.jsx'

export default function Achievements() {
  return (
    <>
      <PageHead title="Achievements" />
      <ul className="wrap pb-24">{achievements.map((a) => (
        <li key={a.title} className="grid gap-2 border-t border-line py-10 lg:grid-cols-[3fr_9fr] lg:gap-10"><span className="font-mono text-sm text-soft lg:pt-3">{a.type}{a.year && `, ${a.year}`}</span><div><h2 className="text-3xl sm:text-4xl">{a.title}</h2>{a.place && <p className="mt-2 text-lg text-soft">{a.place}</p>}{!a.year && <Missing>year</Missing>}</div></li>))}</ul>
    </>
  )
}
