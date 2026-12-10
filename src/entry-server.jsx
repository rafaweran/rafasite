import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

// Build-time render of one route to HTML. Used by scripts/prerender.mjs.
export function render(path) {
  return renderToString(<StrictMode><App ssrPath={path} /></StrictMode>)
}
