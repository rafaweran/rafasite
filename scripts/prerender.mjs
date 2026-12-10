// Writes the rendered page content into every prerendered HTML file, plus sitemap.xml and robots.txt.
// Runs after the client build (which writes dist/<route>/index.html with per-route head tags)
// and the SSR build of src/entry-server.jsx.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)
const { routes, SITE_URL } = await import(pathToFileURL(resolve('src/seo.js')).href)

const fileFor = (path) => (path === '/' ? 'dist/index.html' : path === '/404' ? 'dist/404.html' : `dist${path}/index.html`)

for (const path of Object.keys(routes)) {
  if (path === '/work') continue // client redirects /work to /#work
  const file = resolve(fileFor(path))
  const html = readFileSync(file, 'utf8')
  const body = render(path)
  writeFileSync(file, html.replace('<div id="root"></div>', `<div id="root" data-path="${path}">${body}</div>`))
}

const today = new Date().toISOString().slice(0, 10)
const urls = Object.keys(routes).filter((p) => p !== '/404' && p !== '/work')
writeFileSync(resolve('dist/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((p) => `  <url><loc>${SITE_URL}${p === '/' ? '/' : p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`)
writeFileSync(resolve('dist/robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

rmSync(resolve('dist-ssr'), { recursive: true, force: true })
console.log(`prerendered ${urls.length + 1} pages, sitemap.xml, robots.txt`)
