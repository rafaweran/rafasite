import Reveal from '../components/Reveal'
import { CaseResult, DecisionDefended, WorkingWithTeam } from '../components/CaseBrief'
import CaseCta from '../components/CaseCta'
import Testimonial from '../components/Testimonial'
import { testimonials } from '../data'

// Privacy: screenshots must use fictional demo data only (no real patients, records, exams, or physician data).

const chapters = [
  { id: 'problem', label: 'Original problem' },
  { id: 'v1', label: 'First hypothesis' },
  { id: 'learning', label: 'Learning' },
  { id: 'expansion', label: 'Expansion' },
  { id: 'shift', label: 'Product shift' },
  { id: 'ai', label: 'AI-assisted intake' },
  { id: 'care', label: 'Telemonitoring & teleorientation' },
  { id: 'service', label: 'Service design' },
  { id: 'evolution', label: 'Evolution' },
  { id: 'status', label: 'V2' },
  { id: 'learnings', label: 'Learnings' },
]

const meta = [
  { label: 'Role', value: 'Senior Product Designer' },
  { label: 'Team', value: 'Medicine, business, product design and software engineering' },
  { label: 'Timeframe', value: 'November 2025 to June 2026' },
  { label: 'Scope', value: 'Product Strategy · UX/UI · Service Design · Conversational AI · Healthcare · Product Evolution', wide: true },
]

// Core collaborators, as Rafaelle listed them. No fixed team size or ownership structure is implied.
const team = [
  'Dr. Thiago Barros, physician and product stakeholder',
  'Dr. João Crispim, physician and product stakeholder',
  'Fernando, co-founder and software developer',
  'Jil Oliveira, front-end developer',
  'Tassio Meneses, back-end developer',
]

const v1Capabilities = [
  'Physician registration and verification',
  'Physician invites the patient',
  'Structured physician-patient communication',
  '30-day follow-up access',
  'Chat',
  'File sharing',
]

const v1Journey = [
  { actor: 'Physician', steps: ['Registers', 'Professional verification', 'Invites patient'] },
  { actor: 'Patient', steps: ['Accepts invitation', 'Accesses Med.co', 'Communicates with physician', 'Shares files if needed'] },
  { actor: 'Follow-up', steps: ['Up to 30 days', 'Chat and files in one place'] },
]

const scattered = ['Paper', 'PDFs', 'Messaging apps', 'Email', 'Personal devices', 'Different providers']

const v2Journey = [
  'Patient enters Med.co',
  'Explains what is happening',
  'AI gathers context',
  'AI asks relevant questions',
  'Information is structured',
  'System identifies a physician profile relevant to the reported need',
  'Patient is matched with an appropriate physician',
  'Telemonitoring or paid teleorientation continues according to the situation',
]

const aiRole = [
  "understand the patient's reported concern",
  'ask relevant follow-up questions',
  'organize the information',
  'create a preliminary clinical context for the physician',
  'support physician matching based on the reported need and professional specialty',
]

const blueprint = [
  { lane: 'Patient', steps: ['Reports need', 'Answers contextual questions', 'Reviews / continues', 'Connects with physician'] },
  { lane: 'AI layer', steps: ['Collects context', 'Structures information', 'Supports matching'] },
  { lane: 'Platform', steps: ['Identifies relevant physician profile', 'Creates connection', 'Maintains communication context'] },
  { lane: 'Physician', steps: ['Receives structured patient context', 'Reviews information', 'Provides telemonitoring or paid teleorientation'] },
]

const verification = [
  'Professional medical registration verification',
  'Identity verification',
  'Professional documents',
  'Human review when required',
]

const evolution = [
  { label: 'Original problem', text: 'Personal WhatsApp communication' },
  { label: 'V1', text: 'Dedicated physician-patient communication' },
  { label: 'Expansion', text: 'Medical exams and document continuity' },
  { label: 'V2', text: 'Patient-initiated journey', key: true },
  { label: 'V2', text: 'AI-assisted intake', key: true },
  { label: 'V2', text: 'Physician matching', key: true },
  { label: 'Direction', text: 'Telemonitoring + paid teleorientation', key: true },
]

const roleItems = [
  'understanding the initial problem',
  'translating physician needs into product requirements',
  'defining user journeys',
  'information architecture',
  'UX/UI design',
  'prototyping',
  'design system',
  'working with developers',
  'helping prioritize product evolution',
  'designing the AI-assisted experience',
  'supporting product decisions across V1 and V2',
]

// Patient home, V1 vs V2: each row is one decision, not a visual change.
const homeChanges = [
  { area: 'Primary action', before: 'Many actions competed for attention.', after: '“Falar com um médico agora” is the main call to action.', why: 'Reduce decision time and put the main patient need first.' },
  { area: 'Doctors', before: 'Large cards took most of the screen and exposed several actions at once.', after: 'A compact list.', why: 'Lower visual load and make the list easier to scan.' },
  { area: 'Continuity', before: 'Recent care was not prioritized.', after: 'Recent appointments have their own section.', why: 'Support continuity of care and make previous interactions easy to reach.' },
  { area: 'Navigation', before: 'Functions spread across shortcut icons.', after: 'Bottom navigation: Home, Buscar, Exames, Conversas.', why: 'Improve findability and predictability.' },
  { area: 'Search', before: 'Search dominated the top of the home.', after: 'Search lives in the navigation.', why: 'The patient should not have to start by searching for a doctor.' },
  { area: 'Exams', before: 'Upload Exams was a primary shortcut.', after: 'Exams have their own area.', why: 'Separate secondary tasks from the main care flow.' },
  { area: 'Account', before: null, after: '“Complete sua conta” progress.', why: 'Make onboarding progress visible without interrupting the main experience.' },
  { area: 'Privacy', before: null, after: 'A clear privacy message.', why: 'Reinforce trust in a healthcare product.' },
]

// Chapters after V1 describe product evolution and exploration, not V1 functionality.
const EXPLORATION = ['expansion', 'shift', 'ai', 'care', 'service', 'evolution']

function Chapter({ id, title, children, className = '' }) {
  const i = chapters.findIndex((c) => c.id === id)
  const explore = EXPLORATION.includes(id)
  return (
    <section id={`md-${id}`} className={`cs-section ${explore ? 'md-explore' : ''} ${className}`}>
      <div className="wrap">
        <Reveal className="cs-head">
          <p className="cs-eyebrow">
            <span>{String(i + 1).padStart(2, '0')}</span>{chapters[i].label}
            {explore && <em className="md-explore-tag">Exploration</em>}
          </p>
          <h2>{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  )
}

function Beat({ label, title, children }) {
  return (
    <div className="cs-beat">
      <Reveal className="cs-beat-head">
        {label && <p className="cs-beat-label">{label}</p>}
        {title && <h3>{title}</h3>}
      </Reveal>
      {children}
    </div>
  )
}

function Chain({ steps, variant }) {
  return (
    <ol className={`cs-chain ${variant || ''}`}>
      {steps.map((s, i) => (
        <li key={s}>
          {i > 0 && <i aria-hidden="true">→</i>}
          <span>{s}</span>
        </li>
      ))}
    </ol>
  )
}

// Mobile frame. Pass `src` once real (fictional-data) screens exist.
function Phone({ label, src, className = '' }) {
  return (
    <div className={`md-phone ${className}`}>
      <div className="md-phone-screen">
        {src ? <img src={src} alt={label} loading="lazy" /> : (
          <div className="md-phone-empty"><span className="label">Mobile screen</span><span>{label}</span></div>
        )}
      </div>
    </div>
  )
}

const Ph = ({ children }) => <span className="ph">{children}</span>

export default function Medco() {
  return (
    <main className="cs md">
      {/* Hero */}
      <header className="cs-hero wrap md-hero">
        <div>
          <Reveal as="a" href="/#work" className="cs-back">← Selected work</Reveal>
          <Reveal as="p" className="case-kicker">
            <span className="case-num">02</span>
            <span>Med.co</span>
            <span className="dot">·</span>
            <span className="case-cat">Digital Health · Telemonitoring · Teleorientation</span>
          </Reveal>
          <Reveal as="h1">
            Designing a clearer path from patient need to the right medical care.
          </Reveal>
          <Reveal className="cs-prose cs-intro">
            <p>
              Med.co is a digital health product designed to support post-consultation telemonitoring and paid teleorientation while creating
              a more structured relationship between physicians and patients.
            </p>
            <p>
              I worked on the product from its early concept through its evolution into a broader patient-centered
              experience.
            </p>
          </Reveal>
        </div>
        <Reveal className="md-hero-phones">
          <Phone label="Med.co physician home: availability, patient invitations, and patients waiting for care" src={`${import.meta.env.BASE_URL}images/medco-physician-home.webp`} className="back" />
          <Phone label="Med.co patient home: start a consultation, ongoing care, and my physicians" src={`${import.meta.env.BASE_URL}images/medco-home.webp`} className="front" />
        </Reveal>
      </header>

      <CaseResult
        problem="Physicians relied on personal WhatsApp accounts for post-consultation communication, creating fragmented clinical information, unclear professional boundaries, unstructured patient follow-up, and no defined monetization model for additional medical guidance."
        role="Senior Product Designer and sole designer within a cross-functional team, leading product discovery, business analysis, product strategy, UX/UI design, business process modelling, backlog management, developer handoff, and quality assurance."
        changedLabel="What I defined"
        changed={[
          '25 core product workflows defined and documented',
          'A structured 30-day post-consultation monitoring model',
          'Two distinct service models: telemonitoring and paid teleorientation',
          'A monetization model with a 15% platform commission and 85% physician payout',
        ]}
        timeframe="November 2025 to June 2026"
      />

      <div className="wrap">
        <Reveal as="dl" className="cs-meta">
          {meta.map((m) => (
            <div key={m.label} className={m.wide ? 'wide' : ''}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </Reveal>

        <Reveal as="nav" className="cs-arc-groups" aria-label="Project chapters">
          {[
            { name: 'Delivered', items: chapters.filter((c) => !EXPLORATION.includes(c.id)) },
            { name: 'Product exploration', items: chapters.filter((c) => EXPLORATION.includes(c.id)) },
          ].map((g) => (
            <div key={g.name} className="cs-arc-group">
              <p className="cs-arc-name">{g.name}</p>
              <div className="cs-arc">
                {g.items.map((c) => (
                  <a key={c.id} href="/work/medco" onClick={(e) => {
                    e.preventDefault()
                    document.getElementById(`md-${c.id}`)?.scrollIntoView({ behavior: 'smooth' })
                  }}>
                    <span>{String(chapters.indexOf(c) + 1).padStart(2, '0')}</span>{c.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </Reveal>
        <DecisionDefended
          decision="Define the payment, financial and payout rules before building on them, and keep refactoring focused on what stability and functionality required."
          pressure="Development was moving while payment workflows, financial responsibilities and physician payouts were still unclear. The team was also dealing with the existing codebase and architectural improvements. Pushing ahead without resolving both raised the risk of inconsistent implementation, rework and delays."
          businessCase="Payments and payouts are where the product earns money and where errors cost trust with physicians. The model I defined: a 30-day telemonitoring window after each consultation, paid teleorientation beyond it, a 15% platform commission and 85% to the physician. It had to be built on clear rules, not assumptions."
          settled="I worked with stakeholders and developers to turn open requirements into structured workflows, functional documentation, business rules and interface designs. Financial processes were organized around payment responsibilities, transaction statuses, physician payouts and invoice requirements. On the technical side, I argued for architectural changes that served functionality, stability and maintainability. It was continuous alignment between business priorities and technical dependencies, not one meeting."
          cost="More discovery, documentation, validation and implementation review up front. Some earlier decisions and delivery estimates had to be reassessed. I accepted that effort to avoid inconsistent business rules, avoidable rework and long-term technical debt."
        />
        <WorkingWithTeam
          team={team}
          prioritized="I coordinated priorities with the medical stakeholders and the engineering team and turned business requirements into tasks in Jira. Priorities weighed clinical and business value, technical dependencies, development complexity, application stability, critical functionality and release readiness. I kept requirements, design, implementation, testing and stakeholder expectations aligned."
          disagreed="The main disagreement was how much technical refactoring to do during active development. I argued for a focused approach: the architectural changes needed for stability and functionality, without scope growth that could put essential delivery at risk. I also pushed to clarify the financial workflows and document their business rules before building them."
          handoff="More than Figma. Developers received high-fidelity designs and interactive prototypes, business process maps and user flows, functional requirements and business rules, user stories and acceptance criteria, interaction specs, payment and financial workflow documentation, error states and edge cases, Jira tasks, and testing requirements. I stayed in through implementation: clarifying requirements, functional testing, design QA, stakeholder alignment and release validation."
        />
      </div>

      {/* 01 Original problem */}
      <div className="wrap md-phase">
        <Reveal className="md-phase-inner">
          <span className="label">Phase 1</span>
          <p className="md-phase-title">V1 / Delivered</p>
          <p className="md-phase-note">The original problem, the first version designed to solve it, and what it taught us.</p>
        </Reveal>
      </div>

      <Chapter id="problem" title="The product started with a very simple pain point.">
        <div className="cs-two">
          <Reveal className="cs-prose">
            <p>
              In Brazil, physicians often share their personal WhatsApp numbers with patients for follow-up after
              consultations.
            </p>
            <p>While convenient, this can blur the boundary between personal communication and clinical interaction.</p>
            <p>
              Patients may continue sending messages outside the intended context, and physicians lose control over
              where follow-up communication happens.
            </p>
            <p>
              <strong>
                Two physicians came to the project with a straightforward idea: create a dedicated environment for
                post-consultation communication.
              </strong>
            </p>
          </Reveal>
          <Reveal className="cs-hypothesis">
            <p className="label">The first problem was not telemedicine</p>
            <p>It was communication boundaries.</p>
          </Reveal>
        </div>
      </Chapter>

      {/* 02 First hypothesis + V1 journey */}
      <Chapter id="v1" title="What if the physician could keep follow-up communication inside a dedicated clinical environment?">
        <div className="cs-two">
          <Reveal className="cs-prose">
            <p>The first version of Med.co was designed primarily around the physician.</p>
            <p>
              The physician would register, verify their professional identity, and invite an existing patient into
              the platform. After a consultation, the patient could continue communicating with that physician for up
              to 30 days.
            </p>
            <p>The experience was intentionally simple.</p>
            <p>
              <strong>
                V1 focused on creating a structured post-consultation channel between physicians and patients, replacing
                the need to exchange personal WhatsApp numbers while preserving continuity of care.
              </strong>
            </p>
          </Reveal>
          <Reveal className="cs-goals">
            <p className="label">Core V1 capabilities</p>
            <ul className="cs-ticks">{v1Capabilities.map((c) => <li key={c}>{c}</li>)}</ul>
          </Reveal>
        </div>

        <Beat label="V1 journey" title="The first journey started with the physician.">
          <Reveal className="md-lanes">
            {v1Journey.map((l) => (
              <div key={l.actor} className="md-lane">
                <p className="md-lane-name">{l.actor}</p>
                <Chain steps={l.steps} variant="accent" />
              </div>
            ))}
          </Reveal>
          <Reveal as="p" className="cs-statement">
            V1 was designed around an <em>existing</em> physician-patient relationship.
          </Reveal>
          <Reveal className="md-phone-row">
            <Phone label="Med.co V1 patient home: my physicians, consultations, and exams" src={`${import.meta.env.BASE_URL}images/medco-v1-patient-home.jpg`} />
            <Phone label="Med.co V1 physician home: invite a patient, messages waiting for a reply, and connection requests" src={`${import.meta.env.BASE_URL}images/medco-v1-physician-home.jpg`} />
            <Phone label="Med.co V1 physician search by name or specialty" src={`${import.meta.env.BASE_URL}images/medco-v1-search-physicians.jpg`} />
          </Reveal>
        </Beat>
      </Chapter>

      {/* 03 Learning + fragmentation */}
      <Chapter id="learning" title="Communication was only one part of the problem.">
        <div className="cs-research">
          <Reveal className="cs-research-side">
            <div className="cs-bigstat">
              <b>≈15</b>
              <span>healthcare professionals in research and product conversations</span>
            </div>
            <dl>
              <div><dt>Method</dt><dd>Professional conversations + benchmark research</dd></div>
              <div><dt>Focus</dt><dd>Primarily physician-focused</dd></div>
            </dl>
          </Reveal>
          <Reveal className="cs-prose">
            <p>
              As the product evolved and we spoke with physicians, it became clear that the value of Med.co could go
              beyond replacing WhatsApp.
            </p>
            <p>We conducted benchmark research and conversations with approximately 15 healthcare professionals.</p>
            <p>
              <strong>
                The communication problem was real, but it was not always the most significant friction in the
                broader patient experience.
              </strong>
            </p>
          </Reveal>
        </div>

        <Beat label="Another fragmented experience" title="Patient medical information was fragmented too.">
          <div className="cs-two">
            <Reveal className="cs-prose">
              <p>
                In Brazil, medical exams are often received from different laboratories, clinics, and providers
                without a single place where patients can keep them organized over time.
              </p>
              <p>
                This made it harder for patients to keep their own medical information organized and share it when
                needed.
              </p>
            </Reveal>
            <Reveal className="cs-fragments">
              <p className="label">Documents may end up spread across</p>
              <ul>{scattered.map((f) => <li key={f}>{f}</li>)}</ul>
            </Reveal>
          </div>
          <Reveal as="p" className="cs-statement accent">
            The communication was fragmented.<br />The documents were fragmented too.
          </Reveal>
        </Beat>
      </Chapter>

      {/* 04 Expansion */}
      <div className="wrap md-phase">
        <Reveal className="md-phase-inner">
          <span className="label">Phase 2</span>
          <p className="md-phase-title">Product evolution / Exploration</p>
          <p className="md-phase-note">
            As the product evolved, the team explored a broader healthcare experience beyond the original follow-up flow,
            including AI-assisted intake, teleorientation, and more structured access to physicians.
          </p>
        </Reveal>
      </div>

      <Chapter id="expansion" title="The product began evolving beyond chat.">
        <div className="cs-two">
          <Reveal className="cs-prose">
            <p>
              We expanded the experience so patients could keep medical exams and documents inside the product and
              choose when to share them with a physician.
            </p>
            <p>
              This introduced a new role for Med.co: not only a communication channel, but also a place where patients
              could maintain continuity of important medical information.
            </p>
            <p className="cs-statement small">The product was becoming more patient-centered.</p>
          </Reveal>
          <Reveal className="md-evo-compare">
            <div>
              <p className="label">V1</p>
              <Chain steps={['Physician', 'Patient', 'Chat']} variant="muted" />
            </div>
            <p className="md-down" aria-hidden="true">↓ Product evolution</p>
            <div>
              <p className="label accent">Expanded experience</p>
              <Chain steps={['Patient profile', 'Medical documents', 'Exam history', 'Controlled sharing', 'Physician communication']} variant="accent" />
            </div>
          </Reveal>
        </div>
        <Reveal className="md-phone-row">
          <Phone label="Med.co patient home: ongoing care, my physicians, and access to exams" src={`${import.meta.env.BASE_URL}images/medco-home.webp`} />
          <Phone label="Med.co assistant: the patient describes what is happening by voice or text, and the assistant organizes it for the physician" src={`${import.meta.env.BASE_URL}images/medco-ai-assistant.jpg`} />
          <Phone label="Med.co my exams: the patient keeps exams in one place, with status for each upload" src={`${import.meta.env.BASE_URL}images/medco-exams.jpg`} />
        </Reveal>
      </Chapter>

      {/* 05 Product shift + V2 journey */}
      <Chapter id="shift" title="The biggest shift was changing who could start the journey.">
        <Reveal className="cs-prose narrow">
          <p>In V1, the patient entered Med.co because a physician invited them.</p>
          <p>In V2, the patient can enter the platform without already having a physician.</p>
          <p>
            <strong>
              This changed the product from a tool supporting an existing medical relationship into a broader
              healthcare access experience.
            </strong>
          </p>
        </Reveal>
        <Reveal className="md-versus">
          <div className="md-v md-v1">
            <p className="label">V1</p>
            <p className="md-v-title">Doctor-centered entry</p>
            <p>Physician invites patient</p>
          </div>
          <span className="md-v-arrow" aria-hidden="true">→</span>
          <div className="md-v md-v2">
            <p className="label">V2</p>
            <p className="md-v-title">Patient-centered entry</p>
            <p>Patient starts with a medical need</p>
          </div>
        </Reveal>

        <Beat label="Explored V2 journey" title="From “I need a doctor” to a structured medical interaction.">
          <Reveal as="ol" className="md-journey">
            {v2Journey.map((s, i) => (
              <li key={s} className={i >= 2 && i <= 5 ? 'ai' : ''}>
                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                <span>{s}</span>
                {i >= 2 && i <= 5 && <em>AI-assisted</em>}
              </li>
            ))}
          </Reveal>
          <Reveal as="p" className="cs-statement">
            The goal is to reduce uncertainty at the beginning of the journey and help connect the patient with a
            physician whose specialty is relevant to the reported need.
          </Reveal>
        </Beat>
      </Chapter>

      {/* 06 AI role + matching */}
      <Chapter id="ai" title="AI-assisted intake was explored to structure the start of the journey, not to replace the physician.">
        <div className="cs-two">
          <Reveal className="cs-goals">
            <p className="label">In this concept, AI-assisted intake would collect context before the physician interaction. Its role would be to</p>
            <ul className="cs-ticks">{aiRole.map((r) => <li key={r}>{r}</li>)}</ul>
            <p className="md-scope-note">Product exploration. Not presented as launched functionality.</p>
          </Reveal>
          <Reveal className="md-guard">
            <p className="label">Design boundary</p>
            <p>The AI does not diagnose the patient.</p>
            <p className="md-guard-sub">
              It produces patient-reported information and a structured intake, so the physician starts with
              preliminary clinical context instead of a blank conversation.
            </p>
          </Reveal>
        </div>

        <Beat label="Physician matching" title="Matching starts from the patient's need, not from a directory.">
          <div className="cs-two">
            <Reveal className="cs-prose">
              <p>
                Instead of asking the patient to understand which medical specialty they need, the experience begins
                with the patient describing the problem in their own words.
              </p>
              <p>
                The AI-assisted flow identifies the context of the request and uses the physician's specialty and
                professional profile to find a relevant match.
              </p>
            </Reveal>
            <Reveal className="md-chat" aria-label="Illustrative AI-assisted intake example">
              <p className="label">Illustrative example</p>
              <div className="md-bubble patient">I have a red eye and I'm experiencing discomfort.</div>
              <div className="md-match">
                <span className="md-match-dot" />
                <div>
                  <p className="md-match-title">Specialty aligned with the reported need</p>
                  <p>The intake organizes the request so it can be matched to a relevant physician profile.</p>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal className="md-gap">
            <p>“I know something is wrong”</p>
            <span aria-hidden="true">→</span>
            <p>“I know which physician I should talk to”</p>
          </Reveal>
          <Reveal as="p" className="cs-footnote">
            The system helps reduce the gap between the two. It suggests a relevant physician; it does not guarantee a
            perfect match.
          </Reveal>
        </Beat>
      </Chapter>

      {/* 07 Telemonitoring vs paid teleorientation */}
      <Chapter id="care" title="Not every interaction is a new consultation.">
        <Reveal className="cs-prose narrow">
          <p>
            Med.co distinguishes between monitoring after an existing consultation and new medical guidance that the
            patient pays for. I defined the rules, payment workflow and physician payouts for both.
          </p>
        </Reveal>
        <div className="cs-flows">
          <Reveal className="cs-flowblock">
            <p className="cs-ver v2">Telemonitoring</p>
            <h3>Continuity after an existing consultation</h3>
            <Chain steps={['Existing physician relationship', 'Consultation already happened', '30-day follow-up window']} variant="accent" />
            <p className="cs-flow-copy">During the window, the patient can:</p>
            <ul className="cs-ticks">
              <li>send messages</li>
              <li>share exams</li>
              <li>ask follow-up questions related to the consultation</li>
            </ul>
          </Reveal>
          <Reveal className="cs-flowblock after">
            <p className="cs-ver v2">Paid teleorientation</p>
            <h3>A new medical need becomes paid guidance</h3>
            <Chain steps={['New medical need', 'AI-assisted intake', 'Relevant physician match', 'Paid teleorientation']} variant="accent" />
            <p className="cs-flow-copy">
              When the patient needs new guidance rather than follow-up from an existing consultation, the journey
              moves into paid teleorientation. The platform keeps a 15% commission and the physician receives 85%.
            </p>
          </Reveal>
        </div>
      </Chapter>

      {/* 08 Service design + trust */}
      <Chapter id="service" title="The experience connects multiple actors, not just screens.">
        <Reveal className="md-blueprint" role="table" aria-label="Simplified service blueprint">
          {blueprint.map((l) => (
            <div key={l.lane} className="md-bp-lane" role="row">
              <p className="md-bp-name" role="rowheader">{l.lane}</p>
              <div role="cell"><ol>{l.steps.map((s) => <li key={s}>{s}</li>)}</ol></div>
            </div>
          ))}
        </Reveal>

        <Beat label="Trust and professional verification" title="Trust starts with verified professionals.">
          <div className="cs-two">
            <Reveal className="cs-prose">
              <p>
                Before a physician can receive patients through Med.co, their professional credentials and identity
                must be verified.
              </p>
              <p>
                This verification step helps ensure that only qualified professionals can provide telemonitoring and
                teleorientation through the platform.
              </p>
            </Reveal>
            <Reveal className="md-verify">
              <p className="label">Physician verification</p>
              <ul>{verification.map((v) => <li key={v}>{v}</li>)}</ul>
            </Reveal>
          </div>
          <Reveal as="p" className="cs-footnote">
            Patients access Med.co through their email/account flow and do not go through the same professional
            verification process.
          </Reveal>
        </Beat>
      </Chapter>

      {/* 09 Evolution + role */}
      <Chapter id="evolution" title="Med.co evolved from a communication tool into a healthcare access experience.">
        <Reveal as="ol" className="md-evolution">
          {evolution.map((e, i) => (
            <li key={i} className={e.key ? 'key' : ''}>
              <p className="label">{e.label}</p>
              <p className="md-evo-text">{e.text}</p>
            </li>
          ))}
        </Reveal>

        <Beat label="My role" title="Designing the experience while helping shape the product.">
          <div className="cs-two">
            <Reveal className="cs-prose">
              <p>
                As the only product designer, I designed the Med.co experience end to end and also covered business
                analysis, product strategy, project management and quality assurance, working with physicians, the
                co-founder and the front-end and back-end developers. I connected clinical requirements, business
                objectives and technical implementation across the product lifecycle.
              </p>
              <p><strong>The work went beyond interface design. I was involved in defining how the product itself should evolve.</strong></p>
            </Reveal>
            <Reveal className="cs-goals">
              <p className="label">My role included</p>
              <ul className="cs-ticks">{roleItems.map((r) => <li key={r}>{r}</li>)}</ul>
            </Reveal>
          </div>
        </Beat>
      </Chapter>

      {/* 10 Status */}
      <Chapter id="status" title="The second version, redesigned around care.">

        <Beat label="Before / After" title="The patient home, V1 to V2.">
          <Reveal className="cs-prose narrow">
            <p>
              The redesign moved the home from a feature-heavy dashboard to a task-oriented entry point, built around
              what the patient most often needs to do next.
            </p>
          </Reveal>
          <div className="md-ba">
            <Reveal as="figure" className="md-ba-shot">
              <figcaption><span className="label">Before</span>V1 home</figcaption>
              <div className="md-ba-phone"><img src={`${import.meta.env.BASE_URL}images/medco-home-before.webp`} alt="V1 patient home: search bar, four shortcut icons, and large doctor cards with three actions each" loading="lazy" /></div>
            </Reveal>
            <Reveal as="figure" className="md-ba-shot">
              <figcaption><span className="label">After</span>V2 home</figcaption>
              <div className="md-ba-phone"><img src={`${import.meta.env.BASE_URL}images/medco-home-after.webp`} alt="V2 patient home: Falar com um médico agora as the main action, recent appointments, a compact doctors list, and bottom navigation" loading="lazy" /></div>
            </Reveal>
          </div>
          <Reveal as="dl" className="md-ba-list">
            {homeChanges.map((c) => (
              <div key={c.area}>
                <dt>{c.area}</dt>
                <dd>
                  {c.before ? <p><span>Before</span>{c.before}</p> : <p className="none" aria-hidden="true" />}
                  <p><span>After</span>{c.after}</p>
                  <p className="why"><span>Why</span>{c.why}</p>
                </dd>
              </div>
            ))}
          </Reveal>
          <Reveal as="p" className="md-ba-sum">
            The redesign shifted the home from a feature dashboard to a patient-centered entry point, prioritizing
            immediate care, continuity, and lower cognitive load.
          </Reveal>
        </Beat>
      </Chapter>

      {/* 11 Learnings */}
      <Chapter id="learnings" title="A product can solve the original problem and still reveal a larger opportunity.">
        <div className="cs-two">
          <Reveal className="cs-prose">
            <p>
              Med.co started with a very specific physician pain point: separating personal messaging from clinical
              communication.
            </p>
            <p>
              But as the product evolved, we discovered broader problems involving patient information, medical
              documents, healthcare access, and how patients find the right physician.
            </p>
            <p>
              One of the most important lessons from the project was that solving the first problem does not mean the
              product opportunity has been fully understood.
            </p>
          </Reveal>
          <Reveal className="cs-reflection">
            <p className="label">Reflection</p>
            <p>
              The strongest product decisions came from continuing to question the original scope rather than treating
              the first solution as final.
            </p>
          </Reveal>
        </div>
        {testimonials.filter((t) => t.project === 'medco').map((t) => <Testimonial key={t.name} t={t} className="in-case" />)}
      </Chapter>

      <section className="cs-end">
        <div className="wrap">
          <Reveal as="p" className="cs-end-statement">
            From protecting physicians' personal communication<br />to helping patients reach the <em>right medical care</em>.
          </Reveal>
          <Reveal as="p" className="cs-end-copy">
            Med.co evolved from a simple post-consultation communication tool into a broader digital health experience,
            designed around post-consultation telemonitoring, paid teleorientation, and AI-assisted intake.
          </Reveal>
        </div>
      </section>

      <CaseCta />

      <section className="cs-nextnav">
        <div className="wrap">
          <a href="/work/myclinic360" className="cs-next-link">
            <span className="label">Next project</span>
            <span className="cs-next-name">MyClinic360 <span aria-hidden="true">→</span></span>
            <span className="cs-next-cat">Healthcare SaaS</span>
          </a>
          <a href="/#work" className="cs-back">← Back to selected work</a>
        </div>
      </section>
    </main>
  )
}
