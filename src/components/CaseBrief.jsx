import Reveal from './Reveal'

// Visible placeholder for content only Rafaelle can provide. Never ship a page with one of these.
export function Pending({ children }) {
  return <span className="pending-content">CONTENT PENDING: {children}</span>
}

// Top-of-case summary: business problem, role, what changed, timeframe. Sits right under the case title.
export function CaseResult({ problem, role, changed, changedLabel = 'What changed', timeframe }) {
  return (
    <Reveal as="dl" className="case-result wrap">
      <div><dt>Business problem</dt><dd>{problem}</dd></div>
      <div><dt>My role</dt><dd>{role}</dd></div>
      <div className="wide">
        <dt>{changedLabel}</dt>
        <dd><ul>{changed.map((c, i) => <li key={i}>{c}</li>)}</ul></dd>
      </div>
      <div><dt>Timeframe</dt><dd>{timeframe}</dd></div>
    </Reveal>
  )
}

// The central decision of the case, with its pressure, business case, resolution and cost.
export function DecisionDefended({ decision, pressure, businessCase, settled, cost }) {
  const rows = [
    ['The decision', decision],
    ['The pressure', pressure],
    ['The business case', businessCase],
    ['How it was settled', settled],
    ['What it cost', cost],
  ].filter(([, v]) => v)
  return (
    <Reveal as="section" className="case-decision">
      <p className="label">A decision I defended</p>
      <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </Reveal>
  )
}

// How Rafaelle works inside a team that is not hers.
export function WorkingWithTeam({ team, prioritized, disagreed, handoff }) {
  return (
    <Reveal as="section" className="case-team">
      <p className="label">Working with the team</p>
      <ul className="case-team-people">{team.map((t) => <li key={t}>{t}</li>)}</ul>
      {(prioritized || disagreed || handoff) && (
        <dl>
          {prioritized && <div><dt>How the work was prioritized</dt><dd>{prioritized}</dd></div>}
          {disagreed && <div><dt>Where I disagreed</dt><dd>{disagreed}</dd></div>}
          {handoff && <div><dt>Handoff</dt><dd>{handoff}</dd></div>}
        </dl>
      )}
    </Reveal>
  )
}
