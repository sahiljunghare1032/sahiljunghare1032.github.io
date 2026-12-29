import { createContext, useContext, useEffect, useState } from 'react'
import { routes } from '../data/routes.js'

// Normal web addresses by default. Set VITE_ROUTER=hash for hosts without folders.
const HASH = import.meta.env.VITE_ROUTER === 'hash'
const BASE = import.meta.env.BASE_URL
const toHash = (path) => (path === '/' ? 'home' : path.slice(1).replaceAll('/', '-'))
const Ctx = createContext(null)

export const asset = (file) => BASE + file
export const href = (path) => (HASH ? '#' + toHash(path) : BASE + (path === '/' ? '' : path.slice(1) + '/'))

function current() {
  if (HASH) {
    const id = location.hash.slice(1)
    return id ? routes.find((r) => toHash(r.path) === id) : routes[0]
  }
  const path = '/' + location.pathname.slice(BASE.length).replace(/\/+$/, '')
  return routes.find((r) => r.path === path)
}

export function Router({ children }) {
  const [route, setRoute] = useState(current)
  useEffect(() => {
    const update = () => setRoute(current())
    const event = HASH ? 'hashchange' : 'popstate'
    addEventListener(event, update)
    return () => removeEventListener(event, update)
  }, [])
  const go = (path) => {
    if (HASH) location.hash = toHash(path)
    else { history.pushState(null, '', href(path)); setRoute(current()) }
    scrollTo({ top: 0, behavior: 'instant' })
  }
  return <Ctx.Provider value={{ route, go }}>{children}</Ctx.Provider>
}
export const useRouter = () => useContext(Ctx)

export function Link({ to, onClick, ...rest }) {
  const { go } = useRouter()
  return <a href={href(to)} {...rest} onClick={(e) => {
    onClick?.(e)
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return
    e.preventDefault(); go(to)
  }} />
}
