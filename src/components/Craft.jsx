import Reveal from './Reveal'

// Interface craft: evidence from real products. A Nextlar dashboard component, the Med.co Figma library,
// MyClinic360 before/after screens, and live City Furnace screens.
const img = (f) => `${import.meta.env.BASE_URL}images/${f}`

// Med.co design system (Figma). Only values visible in the file.
const themes = [
  { name: 'Patient', value: '#1D4ED8' },
  { name: 'Doctor', value: '#123F37' },
]


export default function Craft() {
  return (
    <div className="craft">
      {/* 1 Anatomy */}
      <Reveal className="craft-card wide">
        <div className="craft-copy">
          <p className="label">Component anatomy</p>
          <p className="craft-desc">Reusable components structured around hierarchy, clarity, and predictable behavior.</p>
          <p className="craft-note">Nextlar dashboard, daily nudge card.</p>
        </div>
        <figure className="cf-shot"><img src={img('craft-nx-card.webp')} alt="Nextlar daily nudge card: icon, eyebrow, title, supporting text, primary action and dismiss" loading="lazy" /></figure>
        <ol className="cf-callouts">
          <li><b>Icon + eyebrow</b> context first: what kind of message this is</li>
          <li><b>Title</b> the situation in one line</li>
          <li><b>Supporting text</b> why it matters, without blame</li>
          <li><b>Primary action</b> one clear next step</li>
          <li><b>Dismiss</b> the user stays in control</li>
        </ol>
      </Reveal>

      <CraftStates />

      {/* 3 Tokens */}
      <Reveal className="craft-card">
        <div className="craft-copy">
          <p className="label">Tokens</p>
          <p className="craft-desc">Consistent tokens create a scalable visual language across the product.</p>
          <p className="craft-note">
            Med.co design system in Figma. Two profiles, one system: patient and physician share every component and
            switch brand through a variable mode.
          </p>
        </div>
        <ul className="cf-swatches">
          {themes.map((t) => (
            <li key={t.name}><i style={{ background: t.value }} /><span>{t.name} mode</span><code>{t.value}</code></li>
          ))}
        </ul>
        <figure className="cf-shot"><img src={img('craft-medco-spacing-radius.webp')} alt="Med.co spacing scale in multiples of 4 and radius scale, from the Figma library" loading="lazy" /></figure>
        <p className="craft-note">Spacing in multiples of 4. A missing step is added to the collection, never typed into one instance.</p>
        <div className="cf-scale">
          <p className="cf-state-name">Type scale</p>
          <code>Display · Heading · Body · Label · Caption 12/16 · Overline 11/14</code>
        </div>
      </Reveal>

      {/* 4 Responsiveness */}
      <Reveal className="craft-card">
        <div className="craft-copy">
          <p className="label">Responsiveness</p>
          <p className="craft-desc">Layouts adapt to context, screen size, and task priority rather than simply shrinking.</p>
          <p className="craft-note">City Furnace, live site I designed and built.</p>
        </div>
        <div className="cf-resp">
          <figure className="cf-desk"><img src={img('craft-cf-desktop.jpg')} alt="City Furnace homepage on desktop" loading="lazy" /></figure>
          <figure className="cf-mob"><img src={img('craft-cf-mobile.jpg')} alt="City Furnace homepage on mobile" loading="lazy" /></figure>
        </div>
        <ul className="cf-resp-notes">
          <li>Navigation and phone number collapse into a menu; the quote CTA stays first.</li>
          <li>Both actions become full-size touch targets, stacked by priority.</li>
          <li>The thermostat visual moves below the message instead of competing with it.</li>
        </ul>
      </Reveal>

      <CraftWorkflow />
    </div>
  )
}

// Field states from the Med.co design system.
export function CraftStates() {
  return (
      <Reveal className="craft-card wide">
      <div className="craft-copy">
        <p className="label">States</p>
        <p className="craft-desc">Every interaction is designed beyond the default state.</p>
        <p className="craft-note">Med.co design system in Figma, field component.</p>
      </div>
      <figure className="cf-shot"><img src={img('craft-medco-field-states.png')} alt="Med.co field component in empty, filled, focus, error and disabled states" loading="lazy" /></figure>
      <ul className="cf-a11y">
        <li><b>Empty, filled, focus</b><span>Focus uses a 2px border, so it never depends on color alone.</span></li>
        <li><b>Error</b><span>Red border plus an icon and a message under the field.</span></li>
        <li><b>Disabled</b><span>Muted fill and text, clearly not interactive.</span></li>
      </ul>
    </Reveal>

  )
}

// Workflow simplification: MyClinic360 rescheduling before and after.
export function CraftWorkflow() {
  return (
    <Reveal className="craft-card wide">
      <div className="craft-copy">
        <p className="label">Workflow simplification</p>
        <p className="craft-desc">Frequent actions should happen where the user already is.</p>
        <p className="craft-note">MyClinic360 scheduling. Rescheduling went from five steps across screens to two, inside the appointment.</p>
      </div>
      <div className="cf-ba">
        <figure className="cf-shot">
          <img src={img('mc-v1-appointment.webp')} alt="MyClinic360 version 1 appointment view, where rescheduling meant leaving for the calendar" loading="lazy" />
          <figcaption>Before: rescheduling meant leaving the appointment for the calendar.</figcaption>
        </figure>
        <figure className="cf-shot">
          <img src={img('mc-v2-appointment.webp')} alt="MyClinic360 version 2 appointment view with reschedule available in place" loading="lazy" />
          <figcaption>After: reschedule from the appointment itself, in two steps.</figcaption>
        </figure>
      </div>
    </Reveal>
  )
}
