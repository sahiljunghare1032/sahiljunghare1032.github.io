import { Link } from '../lib/router.jsx'
import { PageHead } from '../components/ui.jsx'

export default function NotFound() {
  return <><PageHead title="Page not found">This address does not match a page on the site.</PageHead><div className="wrap pb-28"><Link to="/projects" className="btn btn-main">View projects</Link></div></>
}
