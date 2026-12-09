import { useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import Seo from '../components/Seo'
import Crumbs from '../components/Crumbs'
import ProductCard from '../components/ProductCard'
import ConfiguratorSpotlight from '../components/ConfiguratorSpotlight'
import NotFound from './NotFound'
import { applications, categories, divisions, products } from '../data/products'
import { brandList, categoryOf, divisionName, haystack } from '../lib/catalogue'

const sel = (active = false) => `min-h-11 w-full rounded-full border ${active ? 'border-[color:var(--accent)] bg-white' : 'border-line bg-pill'} px-4 text-[14px] text-ink`

export default function Browse() {
  const { division, category } = useParams()
  const [sp, setSp] = useSearchParams()
  const d = division ?? sp.get('d') ?? '', c = category ?? sp.get('c') ?? ''
  const q = sp.get('q') ?? '', brand = sp.get('brand') ?? '', app = sp.get('app') ?? ''
  const cat = division && category ? categoryOf(division, category) : undefined
  const set = (k: string, v: string) => { const n = new URLSearchParams(sp); v ? n.set(k, v) : n.delete(k); if (k === 'd') n.delete('c'); setSp(n, { replace: true }) }
  const list = useMemo(() => {
    const t = q.trim().toLowerCase()
    return products.filter(p => (!d || p.division === d) && (!c || p.category === c) && (!brand || p.brand === brand) && (!app || p.apps.includes(app)) && (!t || haystack(p).includes(t)))
  }, [d, c, q, brand, app])
  if ((division && !divisions.some(x => x.slug === division)) || (category && !cat)) return <NotFound />
  const title = cat?.name ?? (division ? divisionName(division) : 'All products')
  const lede = cat?.summary ?? (division ? 'Instruments and systems for ' + (division === 'industrial' ? 'industrial inspection and testing.' : 'life science research and laboratories.') : 'Microscopes, videoscopes, plant growth chambers, hardness testers and laboratory equipment from our partner manufacturers.')
  const path = '/products' + (division ? `/${division}` : '') + (category ? `/${category}` : '')
  const catOptions = categories.filter(x => !d || x.division === d)
  const filtered = !!(q || brand || app || (!division && (d || c)))
  const showConfigurator = (!d && !c && !brand && !app && !q) || c === 'microscopes' || brand === 'leica-microsystems'
  return (
    <>
      <Seo title={title} description={lede} path={path} />
      <section className="border-b border-line bg-white"><div className="wrap py-12 lg:py-16">
        <Crumbs items={[{ label: 'Products', to: division ? '/products' : undefined }, ...(division ? [{ label: divisionName(division), to: category ? `/products/${division}` : undefined }] : []), ...(cat ? [{ label: cat.name }] : [])]} />
        <h1 className="mt-6 max-w-[20ch] text-4xl font-semibold leading-[1.05] lg:text-6xl">{title}</h1>
        <p className="mt-4 max-w-[60ch] text-lg text-muted">{lede}</p>
        {cat?.highlights && <ul className="mt-8 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">{cat.highlights.map(h => <li key={h} className="border-t border-line pt-2">{h}</li>)}</ul>}

        <div className="mt-8 border-b border-line">
          <div className="no-scrollbar flex gap-6 overflow-x-auto">
            <Link to="/products" className={`whitespace-nowrap border-b-2 pb-3 text-sm font-medium ${!d ? 'border-ink text-ink' : 'border-transparent text-muted hover:text-ink'}`}>
              All products <span className="text-muted">({products.length})</span>
            </Link>
            {divisions.map(x => (
              <Link key={x.slug} to={`/products/${x.slug}`} className={`whitespace-nowrap border-b-2 pb-3 text-sm font-medium ${d === x.slug ? 'border-ink text-ink' : 'border-transparent text-muted hover:text-ink'}`}>
                {x.name} <span className="text-muted">({products.filter(p => p.division === x.slug).length})</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {catOptions.map(x => {
            const active = c === x.slug && (!d || d === x.division)
            const count = products.filter(p => p.division === x.division && p.category === x.slug).length
            return (
              <Link
                key={x.division + x.slug}
                to={`/products/${x.division}/${x.slug}`}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-4 text-xs font-medium transition-colors sm:text-sm ${active ? 'border-ink bg-pill text-ink' : 'border-line bg-white text-ink hover:border-ink'}`}
              >
                <span>{x.name}</span>
                <span className="text-muted">({count})</span>
              </Link>
            )
          })}
        </div>
      </div></section>

      <section className="wrap py-10 lg:py-14">
        {showConfigurator && <ConfiguratorSpotlight variant="hero" department={d || undefined} className="mb-8" />}
        <form role="search" onSubmit={e => e.preventDefault()} className="grid gap-3 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
          <label className="relative block md:col-span-2 lg:col-span-1"><span className="sr-only">Search products</span>
            <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input type="search" value={q} onChange={e => set('q', e.target.value)} placeholder="Search products, brands, applications" className={sel(!!q) + ' pl-10'} /></label>
          {!division && <label><span className="sr-only">Division</span><select className={sel(!!d)} value={d} onChange={e => set('d', e.target.value)}><option value="">All divisions</option>{divisions.map(x => <option key={x.slug} value={x.slug}>{x.name}</option>)}</select></label>}
          {!category && <label><span className="sr-only">Category</span><select className={sel(!!c)} value={c} onChange={e => set('c', e.target.value)}><option value="">All categories</option>{catOptions.map(x => <option key={x.division + x.slug} value={x.slug}>{x.name}{!d ? ` (${divisionName(x.division)})` : ''}</option>)}</select></label>}
          <label><span className="sr-only">Manufacturer</span><select className={sel(!!brand)} value={brand} onChange={e => set('brand', e.target.value)}><option value="">All manufacturers</option>{brandList.map(b => <option key={b.slug} value={b.slug}>{b.name}</option>)}</select></label>
          <label><span className="sr-only">Application</span><select className={sel(!!app)} value={app} onChange={e => set('app', e.target.value)}><option value="">All applications</option>{applications.map(a => <option key={a.slug} value={a.slug}>{a.name}</option>)}</select></label>
        </form>
        <div className="mt-6 flex items-center justify-between text-sm text-muted" aria-live="polite">
          <p>{list.length} {list.length === 1 ? 'product' : 'products'}</p>
          {filtered && <button className="lnk" onClick={() => setSp({}, { replace: true })}><X size={14} /> Clear filters</button>}
        </div>
        {list.length ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map(p => <ProductCard key={p.division + p.category + p.slug} p={p} as="h2" />)}</div>
        ) : (
          <div className="card mt-6 p-10 text-center"><p className="text-lg font-semibold">No products match these filters.</p><p className="mt-2 text-muted">Try a broader search, or ask our team to help you choose.</p></div>
        )}
      </section>
    </>
  )
}
