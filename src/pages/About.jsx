import { profile as p } from '../data/profile.js'
import { Link } from '../lib/router.jsx'
import { Missing, PageHead } from '../components/ui.jsx'

const Row = ({ title, children }) => <section className="grid gap-5 border-t border-line py-12 lg:grid-cols-[4fr_8fr] lg:gap-10"><h2 className="text-4xl">{title}</h2><div>{children}</div></section>

export default function About() {
  return (
    <>
      <PageHead title={<>I work where <em>circuits meet code.</em></>}>{p.about[0]}</PageHead>
      <div className="wrap pb-16">
        <p className="mb-14 max-w-[68ch] text-lg">{p.about[1]}</p>
        <Row title="Education"><h3 className="text-2xl">{p.education.degree}</h3><p className="mt-2 text-lg">{p.education.college}</p><p className="text-soft">{[p.education.detail, p.education.years].filter(Boolean).join(', ')}</p>{!p.education.years && <Missing>start and end years</Missing>}</Row>
        <Row title="Engineering interests"><ul className="grid gap-x-10 border-t border-line sm:grid-cols-2">{p.interests.map((x) => <li key={x} className="border-b border-line py-3 text-lg">{x}</li>)}</ul></Row>
        <Row title="Technical journey"><ol className="border-l-2 border-accent">{p.journey.map(([date, text, id]) => <li key={date} className="pb-7 pl-6 last:pb-0"><span className="font-mono text-sm text-soft">{date}</span><p className="text-lg">{text}</p><Link to={`/projects/${id}`} className="link">Read the case study</Link></li>)}</ol></Row>
        <Row title="How I work"><dl className="grid gap-7">{p.philosophy.map(([t, d]) => <div key={t}><dt className="text-xl font-semibold">{t}</dt><dd className="mt-1 max-w-[68ch] text-soft">{d}</dd></div>)}</dl></Row>
        <Row title="Career direction"><p className="max-w-[68ch] text-lg">{p.direction}</p></Row>
      </div>
    </>
  )
}
