/** Runs after the pre-render: writes sitemap.xml, robots.txt and the old-URL redirect map into dist/. */
import { readdirSync, statSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { products } from '../src/data/products'
import { productPath } from '../src/lib/catalogue'

const SITE = (process.env.VITE_SITE_URL ?? 'https://theiakshi.in').replace(/\/$/, '')
const walk = (d: string): string[] => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? (f === 'assets' ? [] : walk(p)) : [p] })
const pages = walk('dist').filter(f => f.endsWith('.html') && !f.endsWith('404.html') && !f.endsWith('configurator.html'))
  .map(f => '/' + relative('dist', f).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\.html$/, '')).sort()
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)

// Old WordPress URL -> new URL. Product pages come from the catalogue data; the rest are listed here.
const extra: [string, string][] = [
  ['/about-us', '/about'], ['/contact-us', '/contact'], ['/our-clients', '/about'],
  ['/industrial-video-borescopes', '/products/industrial/videoscopes'], ['/non-articulated-type', '/products/industrial/videoscopes'], ['/articulated-type', '/products/industrial/videoscopes'],
  ['/pipe-inspection-system', '/products/industrial/pipe-inspection'], ['/industrial-microscope', '/products/industrial/microscopes'],
  ['/portable-hardness-tester', '/products/industrial/hardness-testers'], ['/life-science-microscopes', '/products/life-science/microscopes'],
]
const map = [...extra, ...products.map(p => [p.legacy.replace(/\/$/, ''), productPath(p)] as [string, string])].filter(([a, b]) => a !== b)
writeFileSync('dist/_redirects', map.map(([a, b]) => `${a} ${b} 301`).join('\n') + '\n')
writeFileSync('dist/redirects.json', JSON.stringify(map.map(([from, to]) => ({ from, to })), null, 2))
console.log(`postbuild: ${pages.length} sitemap URLs, ${map.length} redirects`)
