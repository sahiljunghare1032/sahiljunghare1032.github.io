import { useState } from 'react'
import { LuArrowUpRight, LuCheck, LuCopy, LuDownload, LuMail } from 'react-icons/lu'
import { profile } from '../data/profile.js'
import { asset } from '../lib/router.jsx'
import { Missing } from './ui.jsx'

export function ResumeButton() {
  return profile.resume ? <a className="btn" href={asset(profile.resume)} download><LuDownload aria-hidden="true" />Download resume</a> : <Missing>resume PDF</Missing>
}
export default function ContactLinks() {
  const [note, setNote] = useState('')
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setNote('Copied') } catch { setNote('Select the address to copy it') }
    setTimeout(() => setNote(''), 2500)
  }
  const row = 'flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line py-5'
  return (
    <div className="border-t border-line">
      <div className={row}>
        <span className="w-24 text-soft">Email</span><strong className="mr-auto break-all text-lg">{profile.email}</strong>
        <span className="flex flex-wrap gap-2"><a className="btn btn-main" href={`mailto:${profile.email}`}><LuMail aria-hidden="true" />Send email</a>
          <button className="btn" onClick={copy}>{note === 'Copied' ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}<span aria-live="polite">{note || 'Copy address'}</span></button></span>
      </div>
      <div className={row}><span className="w-24 text-soft">GitHub</span><a className="link break-all text-lg" href={profile.github} target="_blank" rel="noreferrer">{profile.github.replace('https://', '')}<LuArrowUpRight aria-hidden="true" /></a></div>
      {profile.linkedin ? <div className={row}><span className="w-24 text-soft">LinkedIn</span><a className="link break-all text-lg" href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedin.replace('https://', '')}<LuArrowUpRight aria-hidden="true" /></a></div> : <Missing>LinkedIn link</Missing>}
      <div className="mt-6"><ResumeButton /></div>
    </div>
  )
}
