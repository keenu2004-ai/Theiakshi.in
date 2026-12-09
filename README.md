# THEIAKSHI website

React + TypeScript + Vite + Tailwind, pre-rendered to static HTML (vite-react-ssg). GSAP, Framer Motion and Lenis for motion.

    npm install
    npm run dev          # local development
    npm run build        # pre-render all pages + sitemap.xml, robots.txt, _redirects, redirects.json into dist/
    npm run typecheck

## Content
All catalogue content lives in `src/data/products.ts` (products, categories, applications) and `src/data/site.ts`
(company, brands, services). Products with `pending: true` show a "specifications not yet published" notice.
To add a product, add one entry; pages, filters, sitemap and redirects update on the next build.
Images are currently hot-linked from theiakshi.com. Before launch, download them, convert to WebP/AVIF and point `image` at local files.

## Config
Copy `.env.example` to `.env`. `VITE_SITE_URL` sets the canonical domain; `VITE_FORM_ENDPOINT` enables direct form delivery.

## Redirects
`dist/_redirects` (Netlify / Cloudflare Pages format) and `dist/redirects.json` map every old WordPress URL to its new page.
Serve `dist/404.html` with a 404 status for unknown URLs.

## Tests
    npm run build && pip install playwright && python qa/serve.py &   # then, in another shell:
    python qa/qa.py     # console errors, links, headings, SEO tags, overflow, axe accessibility, search/filter/form/menu behaviour
