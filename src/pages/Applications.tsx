import { Link, useParams } from 'react-router-dom'
import Seo from '../components/Seo'
import Crumbs from '../components/Crumbs'
import ProductCard from '../components/ProductCard'
import ConfiguratorSpotlight from '../components/ConfiguratorSpotlight'
import NotFound from './NotFound'
import { applications, products } from '../data/products'
import { appBySlug, divisionName } from '../lib/catalogue'

export function ApplicationsIndex() {
  return (
    <section className="wrap sec">
      <Seo title="Applications" description="Explore Theiakshi microscopy, inspection, testing and plant research solutions by application." path="/applications" />
      <p className="eyebrow">Applications</p><h1 className="mt-4 max-w-[18ch] text-4xl font-semibold leading-[1.05] lg:text-6xl">Explore by application.</h1>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {applications.map(a => (
          <article key={a.slug} className="card card-hover p-8" data-reveal>
            <p className="eyebrow">{divisionName(a.division)}</p><h2 className="mt-3 text-xl font-semibold">{a.name}</h2><p className="mt-3 text-sm text-muted">{a.summary}</p>
            <p className="mt-4 text-sm">{products.filter(p => p.apps.includes(a.slug)).length} products</p><Link to={`/applications/${a.slug}`} className="lnk mt-4">View application</Link>
          </article>))}
      </div>
      <ConfiguratorSpotlight variant="hero" className="mt-12" />
    </section>
  )
}

export function ApplicationPage() {
  const a = appBySlug(useParams().slug)
  if (!a) return <NotFound />
  const list = products.filter(p => p.apps.includes(a.slug))
  return (
    <>
      <Seo title={a.name} description={a.summary} path={`/applications/${a.slug}`} />
      <section className="bg-tile"><div className="wrap py-12 lg:py-20">
        <Crumbs items={[{ label: 'Applications', to: '/applications' }, { label: a.name }]} />
        <p className="eyebrow mt-8">{divisionName(a.division)}</p><h1 className="mt-4 max-w-[20ch] text-4xl font-semibold leading-[1.05] lg:text-6xl">{a.name}</h1><p className="mt-5 max-w-[56ch] text-lg text-muted">{a.summary}</p>
      </div></section>
      <section className="wrap sec">
        {(a.slug === 'biological-research' || a.slug === 'material-analysis') && (
          <ConfiguratorSpotlight variant="hero" department={a.division} className="mb-12" />
        )}
        <h2 className="h2">Recommended products</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map(p => <ProductCard key={p.division + p.category + p.slug} p={p} />)}</div>
        <Link to="/contact?type=application" className="btn mt-10">Talk to an expert about this application</Link></section>
    </>
  )
}
