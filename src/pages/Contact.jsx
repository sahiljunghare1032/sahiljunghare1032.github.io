import ContactLinks from '../components/ContactLinks.jsx'
import { PageHead } from '../components/ui.jsx'

export default function Contact() {
  return <><PageHead title={<>Have something <em>to build?</em></>}>For embedded hardware roles, project collaboration or freelance electronics work, email is the best way to reach me.</PageHead><div className="wrap pb-28"><ContactLinks /></div></>
}
