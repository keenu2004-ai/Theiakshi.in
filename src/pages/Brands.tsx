import { Link, useParams } from 'react-router-dom'
import Seo from '../components/Seo'
import Crumbs from '../components/Crumbs'
import ProductCard from '../components/ProductCard'
import ConfiguratorSpotlight from '../components/ConfiguratorSpotlight'
import NotFound from './NotFound'
import { applications, products } from '../data/products'
import { brandBySlug, brandList } from '../lib/catalogue'

export function BrandsIndex() {
  return (
    <section className="wrap sec">
      <Seo title="Brands" description="THEIAKSHI INDIA Pvt. Ltd. is an authorized business partner with leading global manufacturers including Leica Microsystems, Yateks, Jinuosh, Magnafield, Nippon and ASONE." path="/brands" />
      <p className="eyebrow">Brands</p><h1 className="mt-4 max-w-[22ch] text-4xl font-semibold leading-[1.05] lg:text-6xl">Authorized business partner with leading global manufacturers.</h1>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {brandList.map(b => (
          <article key={b.slug} className="card card-hover flex flex-col p-8" data-reveal>
            <div className="grid h-24 place-items-center rounded-2xl bg-white p-3"><img src={b.logo} alt={`${b.name} logo`} loading="lazy" className="max-h-full max-w-full object-contain" /></div>
            <p className="eyebrow mt-6">{b.origin}</p><h2 className="mt-2 text-xl font-semibold">{b.name}</h2><p className="mt-3 flex-1 text-sm text-muted">{b.focus}</p>
            <p className="mt-4 text-sm">{products.filter(p => p.brand === b.slug).length} products</p>
            <Link to={`/brands/${b.slug}`} className="lnk mt-4">View brand</Link>
          </article>))}
      </div>
      <ConfiguratorSpotlight variant="hero" className="mt-12" />
    </section>
  )
}

export function BrandPage() {
  const b = brandBySlug(useParams().slug)
  if (!b) return <NotFound />
  const list = products.filter(p => p.brand === b.slug)
  const apps = applications.filter(a => list.some(p => p.apps.includes(a.slug)))
  return (
    <>
      <Seo title={b.name} description={`${b.name} (${b.origin}): ${b.focus}`} path={`/brands/${b.slug}`} />
      <section className="bg-tile"><div className="wrap py-12 lg:py-20">
        <Crumbs items={[{ label: 'Brands', to: '/brands' }, { label: b.name }]} />
        <div className="mt-8 grid items-center gap-10 md:grid-cols-[1fr_240px]">
          <div><p className="eyebrow">{b.origin}</p><h1 className="mt-4 text-4xl font-semibold leading-[1.05] lg:text-6xl">{b.name}</h1><p className="mt-5 max-w-[56ch] text-lg text-muted">{b.focus}</p>
            <p className="mt-4 text-sm text-muted">THEIAKSHI INDIA Pvt. Ltd. is an authorized business partner.</p></div>
          <div className="grid h-32 place-items-center rounded-2xl bg-white p-4"><img src={b.logo} alt={`${b.name} logo`} className="max-h-full max-w-full object-contain" /></div>
        </div>
      </div></section>
      <section className="wrap sec">
        {b.slug === 'leica-microsystems' && <ConfiguratorSpotlight variant="hero" className="mb-12" />}
        <h2 className="h2">Products</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map(p => <ProductCard key={p.division + p.category + p.slug} p={p} />)}</div>
        {apps.length > 0 && <><h2 className="mt-16 text-2xl font-semibold">Applications</h2>
          <div className="mt-4 flex flex-wrap gap-3">{apps.map(a => <Link key={a.slug} to={`/applications/${a.slug}`} className="btn btn-sec !min-h-10">{a.name}</Link>)}</div></>}
      </section>
    </>
  )
}
