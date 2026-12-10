import Reveal from './Reveal'

// A real testimonial: quote paragraphs, name and role. Never add one that was not sent by the person quoted.
export default function Testimonial({ t, className = '' }) {
  return (
    <Reveal as="figure" className={`testimonial ${className}`}>
      <blockquote>{t.quote.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</blockquote>
      <figcaption><b>{t.name}</b><span>{t.role}</span></figcaption>
    </Reveal>
  )
}
