import { useEffect, useLayoutEffect, useState } from 'react'
import Reveal from './components/Reveal'
import CaseStudy from './components/CaseStudy'
import HireActions from './components/HireActions'
import Testimonial from './components/Testimonial'
import LoopVideo from './components/LoopVideo'
import { CraftStates, CraftWorkflow } from './components/Craft'
import MyClinic360 from './pages/MyClinic360'
import Medco from './pages/Medco'
import About from './pages/About'
import Experience from './pages/Experience'
import HowIWork from './pages/HowIWork'
import NotFound from './pages/NotFound'
import { routes } from './seo'
import { profile, facts, cases, experience, builds, testimonials } from './data'

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={scrolled ? 'scrolled' : ''}>
      <div className="wrap">
        <a href="/" className="nav-id">Rafaelle Weran</a>
        <div className="nav-right">
          <ul>
            <li><a href="/#work">Work</a></li>
            <li><a href="/how-i-work">How I work</a></li>
            <li><a href="/experience">Experience</a></li>
            <li><a href="/about">About</a></li>
          </ul>
          <a href="/#contact" className="btn">Let's talk</a>
        </div>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <header className="hero wrap hero-grid">
      <div className="hero-text">
        <Reveal as="p" className="hero-role">Senior Product Designer · Product Strategy · Front-end Implementation</Reveal>
        <Reveal as="h1" className="hero-line">I take a business problem to a working interface, <em>end to end</em>.</Reveal>
        <Reveal as="p" className="hero-sub">I work from the business goal to the shipped screen: research, product direction, interface design, and the front-end that developers build on. Fifteen years in technology, ten in product design.</Reveal>
        <Reveal as="p" className="hero-meta">Senior Product Designer · Edmonton, Canada · Originally from Brazil · {profile.workEligibility}</Reveal>
      </div>
      <Reveal className="hero-avatar">
        <img src={`${import.meta.env.BASE_URL}images/rafaelle-portrait-640.webp`} alt="Rafaelle Weran" width="640" height="640" fetchPriority="high" />
      </Reveal>
    </header>
  )
}

// One quiet band about how I work, using existing copy and facts.
function Approach() {
  return (
    <section id="approach" className="approach">
      <div className="wrap approach-grid">
        <Reveal as="p" className="approach-text">
          I bridge product strategy, systems thinking, UX/UI, and front-end implementation.
        </Reveal>
        <div>
          <Reveal as="dl" className="approach-facts">
            {facts.map((f) => <div key={f.label}><dt>{f.value}</dt><dd>{f.label}</dd></div>)}
          </Reveal>
          <Reveal as="p" className="approach-now">
            Currently: an MBA in progress, and a growing interest in how AI is changing the way we design and build products.
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function WorkedWith() {
  if (!testimonials.length) return null
  return (
    <section id="worked-with" className="worked">
      <div className="wrap">
        <Reveal as="p" className="sec-label">Kind words</Reveal>
        <div className={testimonials.length > 1 ? 'worked-grid' : ''}>
          {testimonials.map((t) => <Testimonial key={t.name} t={t} />)}
        </div>
      </div>
    </section>
  )
}

function SectionHead({ title, meta }) {
  return (
    <div className="sec-head">
      <Reveal as="h2">{title}</Reveal>
      {meta && <span className="label">{meta}</span>}
    </div>
  )
}

const visibleCases = cases.filter((c) => !c.hidden)

function Home() {
  return (
    <main>
      <Hero />

      <section id="work">
        <div className="wrap">
          <Reveal as="p" className="sec-label">Selected work</Reveal>
          <div className="cases">
            {visibleCases.map((c, i) => <CaseStudy key={c.id} index={i} item={c} />)}
          </div>

        </div>
      </section>

      <WorkedWith />
      <section id="craft-preview" className="craft-preview">
        <div className="wrap">
          <div className="craft-preview-head">
            <Reveal as="h2">Interface craft</Reveal>
            <Reveal as="p">Two examples from real products. The rest, with anatomy, tokens and responsive layouts, is on How I work.</Reveal>
          </div>
          <CraftStates />
          <CraftWorkflow />
          <Reveal as="a" href="/how-i-work#craft" className="tile-more craft-preview-link">See how I work<i aria-hidden="true">→</i></Reveal>
        </div>
      </section>

      <Approach />

      <section id="experience">
        <div className="wrap">
          <SectionHead title="Experience" meta="2010 to Present" />
          <ul className="exp-sum">
            {experience.filter((e) => !e.compact).map((e) => (
              <Reveal as="li" key={`${e.org}-${e.period}`}>
                <span className="exp-sum-period">{e.period}</span>
                <span className="exp-sum-role">{e.role}</span>
                <span className="exp-sum-org">{e.org}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal as="a" href="/experience" className="exp-more">Full experience and CV →</Reveal>
        </div>
      </section>

      <section id="builds" className="builds-sec">
        <div className="wrap">
          <div className="builds">
            <div className="builds-head">
              <Reveal as="h2">Shipped end to end</Reveal>
              <Reveal as="p">Two products I designed and coded myself, from information architecture to deploy. Proof that the handoff I write is the handoff I can execute.</Reveal>
            </div>
            <div className="builds-grid">
              {builds.map((b) => (
                <Reveal as="article" key={b.name} className={b.video ? 'build has-media' : 'build'}>
                  {b.video && (
                    <LoopVideo
                      href={b.url} linkLabel={`Open ${b.name} live website`} label={`${b.name} preview`}
                      poster={b.poster} rate={0.6}
                      sources={[...(b.videoWebm ? [{ src: b.videoWebm, type: 'video/webm' }] : []), { src: b.video, type: 'video/mp4' }]}
                    />
                  )}
                  <p className="label">{b.type}</p>
                  <h3>{b.name}</h3>
                  <p className="build-desc">{b.description}</p>
                  <dl>
                    <div><dt>Role</dt><dd>{b.role}</dd></div>
                    <div><dt>Scope</dt><dd>{b.scope}</dd></div>
                  </dl>
                  <a className="build-link" href={b.url} target="_blank" rel="noreferrer">View live website ↗</a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="wrap">
          <Reveal as="h2">Open to full-time, in-house product design roles.</Reveal>
          <Reveal as="p" className="contact-sub">
            I am looking for a product team where design sits close to the business decisions. Edmonton, hybrid or remote. Eligible to work in Canada.
          </Reveal>
          <Reveal><HireActions /></Reveal>
          <footer>
            <span>© 2026 {profile.name}</span>
            <ul>
                <li><a href="/experience">Experience</a></li>
              <li><a href={`mailto:${profile.email}`}>Email</a></li>
            </ul>
          </footer>
        </div>
      </section>
    </main>
  )
}

// Minimal path router. Old "#/work/<id>" links are redirected to "/work/<id>"; "/#anchor" scrolls on the home page.
const pages = {
  '/work/myclinic360': MyClinic360, '/work/medco': Medco,
  '/about': About, '/experience': Experience, '/how-i-work': HowIWork,
}
const isBrowser = typeof window !== 'undefined'
const currentPath = () => window.location.pathname.replace(/\/+$/, '') || '/'

function applyHead(path) {
  const r = routes[path] || routes['/404']
  document.title = r.title
  const set = (sel, v) => document.querySelector(sel)?.setAttribute(sel.startsWith('link') ? 'href' : 'content', v)
  const url = `https://www.rafaelleweran.com${path === '/' ? '/' : path}`
  set('meta[name="description"]', r.description)
  set('meta[property="og:title"]', r.title)
  set('meta[property="og:description"]', r.description)
  set('meta[property="og:url"]', url)
  set('link[rel="canonical"]', url)
}

if (isBrowser && window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', window.location.hash.slice(1))
}
// "/work" is the projects index on the home page.
if (isBrowser && window.location.pathname.replace(/\/+$/, '') === '/work') {
  window.history.replaceState(null, '', '/#work')
}

// ssrPath is set only when the page is prerendered at build time (src/entry-server.jsx).
export default function App({ ssrPath }) {
  const [path, setPath] = useState(() => ssrPath ?? currentPath())
  const Page = pages[path] || (path === '/' ? null : NotFound)

  useEffect(() => {
    const sync = () => setPath(currentPath())
    // Intercept same-origin links so navigation stays client-side.
    const onClick = (e) => {
      const a = e.target.closest('a')
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.hasAttribute('download')) return
      const url = new URL(a.href, window.location.href)
      if (url.origin !== window.location.origin || /\.[a-z0-9]+$/i.test(url.pathname)) return
      e.preventDefault()
      const samePage = url.pathname === window.location.pathname
      window.history.pushState(null, '', url.pathname + url.hash)
      if (samePage && url.hash) document.getElementById(url.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
      else if (samePage) window.scrollTo({ top: 0, behavior: 'smooth' })
      else sync()
    }
    window.addEventListener('popstate', sync)
    document.addEventListener('click', onClick)
    return () => { window.removeEventListener('popstate', sync); document.removeEventListener('click', onClick) }
  }, [])

  // After switching views, jump to the anchor (home) or to the top, and update head tags.
  useLayoutEffect(() => {
    applyHead(path)
    const hash = window.location.hash
    const target = hash.length > 1 && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [path])

  return (
    <>
      <a href="#content" className="skip-link">Skip to content</a>
      <Nav />
      <div id="top" />
      <div id="content" tabIndex={-1}>{Page ? <Page /> : <Home />}</div>
    </>
  )
}
