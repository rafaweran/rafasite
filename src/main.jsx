import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { routes } from './seo'
import './fonts.css'
import './styles.css'
import './case.css'
import './redesign.css'

// Pages are prerendered at build time (scripts/prerender.mjs), so the HTML already holds the content.
// Hydrate it when present; fall back to a fresh render in dev.
const root = document.getElementById('root')
const app = <StrictMode><App /></StrictMode>
// Hydrate only when the prerendered HTML belongs to this URL (a host may serve the home page as a fallback).
const here = window.location.pathname.replace(/\/+$/, '') || '/'
const pre = root.dataset.path
if (root.hasChildNodes() && (pre === here || (pre === '/404' && !routes[here]))) {
  hydrateRoot(root, app)
} else {
  root.textContent = ''
  createRoot(root).render(app)
}
