// Per-route head tags. Used at runtime (App) and at build time (vite.config.js prerenders one HTML file per route,
// so link previews on LinkedIn, Slack, etc. get the right title without running JavaScript).
export const SITE_URL = 'https://www.rafaelleweran.com'
export const OG_IMAGE = `${SITE_URL}/og.png`

export const routes = {
  '/404': {
    title: 'Page not found · Rafaelle Weran',
    description: 'This page does not exist. Continue to the work, experience, or contact sections.',
  },
  '/': {
    title: 'Rafaelle Weran · Senior Product Designer · Edmonton, Canada',
    description:
      'Senior Product Designer working on complex SaaS and healthcare products. I connect business goals, product strategy and front-end implementation. Based in Edmonton, Canada.',
  },
  '/work': {
    title: 'Work · Rafaelle Weran, Senior Product Designer',
    description:
      'Selected product design work: MyClinic360 and Med.co, plus websites designed and built in code.',
  },
  '/experience': {
    title: 'Experience · Rafaelle Weran, Senior Product Designer',
    description:
      'Timeline of roles, teams and clients: Aya Studio, Spieker Point, independent product and UX contracts, and public-sector technology in Brazil.',
  },
  '/how-i-work': {
    title: 'How I work · Rafaelle Weran, Senior Product Designer',
    description:
      'How AI fits into my delivery workflow, and what my interfaces look like up close: component anatomy, states, tokens, responsiveness and accessibility.',
  },
  '/about': {
    title: 'About · Rafaelle Weran, Senior Product Designer',
    description:
      'Senior Product Designer with 15+ years in technology. I design products from the business goal to the front-end developers build on.',
  },
  '/work/myclinic360': {
    title: 'MyClinic360 · Rafaelle Weran, Senior Product Designer',
    description:
      'Designing a specialized clinical platform for pelvic physiotherapists, from discovery and MVP to post-launch evolution.',
  },
  '/work/medco': {
    title: 'Med.co · Rafaelle Weran, Senior Product Designer',
    description:
      'Designing a structured channel between physicians and patients, and exploring its evolution into AI-assisted intake and teleorientation.',
  },
}
