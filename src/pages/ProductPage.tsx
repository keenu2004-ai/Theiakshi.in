import { Link, useParams } from 'react-router-dom'
import { Download, ExternalLink, MessageCircle, Phone } from 'lucide-react'
import { Head } from 'vite-react-ssg'
import Seo from '../components/Seo'
import Crumbs from '../components/Crumbs'
import SpecTable from '../components/SpecTable'
import ProductCard from '../components/ProductCard'
import ConfiguratorSpotlight from '../components/ConfiguratorSpotlight'
import NotFound from './NotFound'
import { company } from '../data/site'
import { products } from '../data/products'
import { SITE } from '../lib/site'
import { appBySlug, brandBySlug, categoryOf, divisionName, findProduct, productPath, quoteLink, related } from '../lib/catalogue'

const List = ({ title, items }: { title: string; items?: string[] }) => !items?.length ? null : (
  <div className="card rounded-2xl p-6 sm:p-8"><h2 className="text-xl font-semibold">{title}</h2><ul className="mt-4 divide-y divide-line border-t border-line text-[15px]">{items.map(i => <li key={i} className="py-3 text-muted">{i}</li>)}</ul></div>)

export default function ProductPage() {
  const { division, category, slug } = useParams()
  const p = findProduct(division, category, slug)
  if (!p) return <NotFound />
  const cat = categoryOf(p.division, p.category), brand = brandBySlug(p.brand)
  const dup = p.name === cat?.name || products.some(x => x !== p && x.name === p.name)
  const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Products', '/products'], [divisionName(p.division), `/products/${p.division}`], [cat?.name ?? p.category, `/products/${p.division}/${p.category}`], [p.name, productPath(p)]].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })) }
  const ld = { '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.summary, image: p.image, ...(brand && { brand: { '@type': 'Brand', name: brand.name } }) }
  const highlights = p.features?.slice(0, 4) ?? (p.specs?.[0]?.rows ?? []).slice(0, 4).map(([k, v]) => `${k}: ${v.split('\n')[0]}`)
  const isMicroscopeOrLeica = p.category === 'microscopes' || p.brand === 'leica-microsystems' || p.slug.includes('microscope')
  return (
    <>
      <Seo title={dup ? `${p.name} (${divisionName(p.division)})` : p.name} description={p.summary} path={productPath(p)} />
      <Head><script type="application/ld+json">{JSON.stringify([ld, crumbs])}</script></Head>

      <nav aria-label="Product sections" className="sticky top-16 z-40 border-b border-line bg-white sm:top-[95px]">
        <div className="wrap flex h-12 items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="no-scrollbar flex items-center gap-5 overflow-x-auto whitespace-nowrap font-medium text-muted">
            <span className="hidden font-semibold text-ink md:inline">{p.name}</span>
            <a href="#overview" className="hover:text-ink">Overview</a>
            <a href="#specs" className="hover:text-ink">Technical Specs</a>
            <a href="#applications" className="hover:text-ink">Applications</a>
            <a href="#enquire" className="hover:text-ink">Enquire</a>
          </div>
          <a href={quoteLink(p.name)} className="btn !min-h-8 shrink-0 px-4 text-xs" rel="noopener">Request a quote</a>
        </div>
      </nav>

      <section className="bg-tile"><div className="wrap py-10 lg:py-16">
        <Crumbs items={[{ label: 'Products', to: '/products' }, { label: divisionName(p.division), to: `/products/${p.division}` }, { label: cat?.name ?? p.category, to: `/products/${p.division}/${p.category}` }, { label: p.name }]} />
        {isMicroscopeOrLeica && <ConfiguratorSpotlight variant="inline" model={p.slug} department={p.division} className="mt-6" />}
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="grid aspect-[4/3] place-items-center rounded-[24px] border border-line bg-stage p-8 shadow-[var(--shadow-rest)] lg:sticky lg:top-40">
            <img src={p.image} fetchPriority="high" decoding="async" alt={`${p.name}${brand ? ' by ' + brand.name : ''}`} className="max-h-full max-w-full object-contain" />
          </div>
          <div>
            <p className="eyebrow">{[brand?.name, p.group].filter(Boolean).join(' · ')}</p>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.05] lg:text-5xl">{p.name}</h1>
            <p className="mt-4 max-w-[52ch] text-lg text-muted">{p.summary}</p>
            {highlights.length > 0 && (
              <ul className="mt-6 space-y-2.5 rounded-2xl border border-line bg-stage p-5 text-sm text-ink">
                {highlights.map(h => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--accent)]" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={quoteLink(p.name)} className="btn" rel="noopener"><MessageCircle size={17} /> Request Institutional Quote</a>
              <Link to={`/contact?type=product&product=${encodeURIComponent(productPath(p).slice(10))}`} className="btn btn-sec">Enquiry form</Link>
              <a href={company.tel} className="btn btn-sec"><Phone size={17} /> {company.phone}</a>
              {p.datasheet && <a href={p.datasheet} className="btn btn-sec" rel="noopener"><Download size={17} /> Datasheet (PDF)</a>}
            </div>
          </div>
        </div>
      </div></section>

      <div id="overview">
        {p.description && <section className="wrap sec !pb-0"><div className="max-w-3xl space-y-5 text-lg leading-relaxed">{p.description.split('\n\n').map(t => <p key={t}>{t}</p>)}</div></section>}
        {(p.features || p.applications || p.accessories) && (
          <section id="applications" className="wrap sec !pb-0"><div className="grid gap-6 md:grid-cols-2"><List title="Key features" items={p.features} /><List title="Applications" items={p.applications} /><List title="Optional accessories" items={p.accessories} />
            {p.sections?.map(s => <List key={s.title} title={s.title} items={s.items} />)}</div></section>)}
        {!p.features && !p.applications && p.sections && <section id="applications" className="wrap sec !pb-0"><div className="grid gap-6 md:grid-cols-2">{p.sections.map(s => <List key={s.title} title={s.title} items={s.items} />)}</div></section>}
        {p.apps.length > 0 && <section className="wrap sec !pb-0"><h2 className="text-xl font-semibold">Application areas</h2><div className="mt-4 flex flex-wrap gap-3">{p.apps.map(a => <Link key={a} to={`/applications/${a}`} className="btn btn-sec !min-h-10">{appBySlug(a)?.name}</Link>)}</div></section>}
      </div>

      {(p.specs || p.pending) && (
        <section id="specs" className="wrap sec"><h2 className="h2">Technical specifications</h2>
          {p.specs?.map((t, i) => <SpecTable key={i} t={t} />)}
          {p.notes && <ul className="mt-8 max-w-3xl list-disc space-y-2 pl-5 text-sm text-muted">{p.notes.map(n => <li key={n}>{n}</li>)}</ul>}
          {p.pending && <div className="card mt-8 p-6"><p className="font-semibold">Detailed specifications for this model are not yet published here.</p>
            <p className="mt-2 text-muted">Contact our team for the datasheet and configuration options.</p></div>}
          <p className="mt-8 text-xs text-muted">Specifications are published by the manufacturer. Configuration, power requirements and availability for India may vary, so please contact us to confirm.</p>
        </section>)}

      {isMicroscopeOrLeica && (
        <section className="wrap pb-16 lg:pb-24">
          <ConfiguratorSpotlight variant="hero" model={p.slug} department={p.division} />
        </section>
      )}

      <section id="enquire" className="border-t border-line bg-stage"><div className="wrap sec grid gap-10 md:grid-cols-2">
        {brand && <div className="card p-8"><p className="eyebrow">Manufacturer</p><h2 className="mt-3 text-2xl font-semibold">{brand.name}</h2><p className="eyebrow mt-1">{brand.origin}</p><p className="mt-4 max-w-[52ch] text-muted">{brand.focus}</p>
          <div className="mt-6 flex flex-wrap gap-6"><Link to={`/brands/${brand.slug}`} className="lnk">About {brand.name}</Link>
            {p.sourceUrl && <a href={p.sourceUrl} className="lnk" rel="noopener noreferrer">Manufacturer product page <ExternalLink size={14} /></a>}</div></div>}
        <div className="card p-8"><p className="eyebrow">Enquiry</p><h2 className="mt-3 text-2xl font-semibold">Talk to an expert about {p.name}.</h2>
          <p className="mt-4 max-w-[52ch] text-muted">Get help with product selection, configuration, installation and support.</p>
          <div className="mt-6 flex flex-wrap gap-3"><a href={quoteLink(p.name)} className="btn" rel="noopener">Request a quote</a><Link to={`/contact?type=product&product=${encodeURIComponent(productPath(p).slice(10))}`} className="btn btn-sec">Enquiry form</Link></div></div>
      </div></section>

      <section className="wrap sec"><h2 className="h2">Related products</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related(p).map(r => <ProductCard key={r.division + r.category + r.slug} p={r} />)}</div></section>
    </>
  )
}
