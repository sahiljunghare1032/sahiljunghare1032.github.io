import { useEffect, useRef } from 'react'
import { Router, useRouter } from './lib/router.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import Project from './pages/Project.jsx'
import About from './pages/About.jsx'
import Skills from './pages/Skills.jsx'
import Experience from './pages/Experience.jsx'
import Achievements from './pages/Achievements.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

const pages = { home: Home, projects: Projects, project: Project, about: About, skills: Skills, experience: Experience, achievements: Achievements, contact: Contact }

function Shell() {
  const { route } = useRouter()
  const main = useRef(null)
  const first = useRef(true)
  const Page = route ? pages[route.page] : NotFound
  useEffect(() => {
    document.title = route?.title || 'Page not found'
    if (first.current) first.current = false
    else { scrollTo({ top: 0, behavior: 'instant' }); main.current?.focus({ preventScroll: true }) }
  }, [route])
  return (
    <>
      <button className="skip" onClick={() => main.current?.focus()}>Skip to content</button>
      <Header />
      <main ref={main} tabIndex={-1} className="page outline-none" key={route?.path || '404'}><Page id={route?.id} /></main>
      <Footer />
    </>
  )
}
export default function App() { return <Router><Shell /></Router> }
