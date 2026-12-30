// Gives every page its own index.html, title and share details, so direct
// links work on GitHub Pages. Also writes the sitemap, robots.txt and 404 page.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { routes } from '../src/data/routes.js'
import { profile } from '../src/data/profile.js'

const out = process.argv[2] || 'dist'
const base = process.env.BASE_PATH || '/'
const site = (process.env.SITE_URL || profile.siteUrl).replace(/\/$/, '') + base
const html = readFileSync(`${out}/index.html`, 'utf8')
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const url = (r) => site + (r.path === '/' ? '' : r.path.slice(1) + '/')

const render = (title, tags) => html.replace(/<title>.*?<\/title>/, () => `<title>${esc(title)}</title>`).replace('<!-- seo -->', () => tags)
for (const r of routes) {
  const d = esc(r.description), t = esc(r.title)
  const image = `${site}images/share.jpg`
  const tags = [
    `<meta name="description" content="${d}" />`, `<link rel="canonical" href="${url(r)}" />`,
    `<meta property="og:type" content="website" />`, `<meta property="og:title" content="${t}" />`, `<meta property="og:description" content="${d}" />`,
    `<meta property="og:url" content="${url(r)}" />`, `<meta property="og:image" content="${image}" />`, `<meta property="og:image:alt" content="Portrait of Sahil Junghare in front of a circuit board" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n    ')
  const dir = out + (r.path === '/' ? '' : r.path)
  mkdirSync(dir, { recursive: true })
  writeFileSync(`${dir}/index.html`, render(r.title, tags))
}
writeFileSync(`${out}/404.html`, render('Page not found', '<meta name="robots" content="noindex" />'))
writeFileSync(`${out}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((r) => `  <url><loc>${url(r)}</loc></url>`).join('\n')}\n</urlset>\n`)
writeFileSync(`${out}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${site}sitemap.xml\n`)
console.log(`Wrote ${routes.length} pages`)
