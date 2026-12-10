import Reveal from './Reveal'
import HireActions from './HireActions'

// Closing contact block for project pages, so contact details are never more than a scroll away.
export default function CaseCta() {
  return (
    <section className="contact case-cta-sec">
      <div className="wrap">
        <Reveal as="h2">Open to full-time, in-house product design roles.</Reveal>
        <Reveal><HireActions /></Reveal>
      </div>
    </section>
  )
}
