import { profile } from '../data'

// Contact for hiring, in order: email (primary), LinkedIn, one-page CV.
export default function HireActions() {
  return (
    <div className="hire-actions">
      <a href={`mailto:${profile.email}`} className="btn hire-primary">Email me</a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hire-link">LinkedIn ↗</a>
      {profile.resumeReady && <a href={profile.resume} className="hire-link" download>Download CV (PDF)</a>}
    </div>
  )
}
