import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronRight, Search } from 'lucide-react'
import { categories, divisions, products } from '../data/products'
import { company, getConfiguratorUrl } from '../data/site'
import TeLogo from '../components/TeLogo'

export default function Hero() {
  const [tab, setTab] = useState<'all' | 'industrial' | 'life-science'>('all')
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const tabs = [
    { id: 'all' as const, label: 'All instruments', count: products.length },
    ...divisions.map(d => ({
      id: d.slug,
      label: d.name,
      count: products.filter(p => p.division === d.slug).length,
    })),
  ]

  const visibleCategories = categories.filter(c => tab === 'all' || c.division === tab)

  function onSearch(e: FormEvent) {
    e.preventDefault()
    const q = query.trim()
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products')
  }

  return (
    <section className="border-b border-line bg-white pt-12 pb-10 lg:pt-16 lg:pb-12">
      <div className="wrap">
        <div className="grid items-start gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
          <div className="lg:pt-4">
            <p className="eyebrow flex flex-wrap items-center gap-x-2 gap-y-1">
              <TeLogo className="h-5 w-5 shrink-0" />
              <span className="inline-flex items-baseline gap-1.5">
                <span className="font-semibold text-ink">THEIAKSHI INDIA</span>{' '}
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#6E6E73]">Pvt. Ltd.</span>
              </span>
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl">
              Industrial Imaging &amp; Life Science Solutions.{' '}
              <span className="text-muted">Precision instruments for every lab and line.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base text-muted sm:text-lg">
              Authorized business partner for Leica Microsystems, Yateks, Jinuosh, Magnafield, Nippon NK System, and ASONE Japan.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link to="/products" className="btn">Explore products <ArrowRight size={16} /></Link>
              <a
                href={getConfiguratorUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sec group border-[#0071E3] text-[#0066CC] hover:border-[#0071E3] hover:bg-[#0071E3]/10 hover:text-[#0066CC]"
              >
                <span>Launch Optical Configurator</span>
                <ChevronRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <Link to="/contact" className="btn btn-sec">Request consultation</Link>
              <Link to="/contact" className="ml-1 inline-flex items-center gap-0.5 text-sm font-medium text-[color:var(--accent-ink)] underline-offset-4 hover:underline">
                Ask a Theiakshi Specialist <ChevronRight size={15} />
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-[28px] border border-[#E5E5EA] bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="eyebrow">Optical &amp; Hardware Precision Showcase</p>
                <a
                  href={getConfiguratorUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-8 items-center gap-1 rounded-full bg-[#0071E3] px-3.5 py-1.5 text-xs font-medium text-white shadow-sm transition-colors hover:bg-[#0077ED]"
                >
                  <span>Configure Optics</span>
                  <ChevronRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-4 flex items-center justify-center rounded-2xl border border-[#E5E5EA] bg-[#F8F9FA] px-6 py-5">
                <img
                  src="/images/microscope-dm500.png"
                  alt="Leica DM500 Optical Microscope System"
                  className="h-48 w-auto max-w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.08)] sm:h-52"
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  to="/brands/leica-microsystems"
                  className="inline-flex items-center rounded-full border border-[#E5E5EA] bg-[#F8F9FA] px-3 py-1 text-xs font-medium text-[#1D1D1F] transition-colors hover:border-[#1D1D1F]"
                >
                  Leica Optical Systems
                </Link>
                <Link
                  to="/products/industrial/videoscopes"
                  className="inline-flex items-center rounded-full border border-[#E5E5EA] bg-[#F8F9FA] px-3 py-1 text-xs font-medium text-[#1D1D1F] transition-colors hover:border-[#1D1D1F]"
                >
                  Yateks Videoscopes
                </Link>
                <Link
                  to="/products/industrial/hardness-testers"
                  className="inline-flex items-center rounded-full border border-[#E5E5EA] bg-[#F8F9FA] px-3 py-1 text-xs font-medium text-[#1D1D1F] transition-colors hover:border-[#1D1D1F]"
                >
                  Hardness &amp; Lab Chambers
                </Link>
              </div>
            </div>

            <div className="card p-5 sm:p-6">
              <p className="eyebrow">Instant catalogue search</p>
              <form role="search" onSubmit={onSearch} className="mt-3 flex items-center gap-2">
                <label className="relative flex-1">
                  <span className="sr-only">Search instruments, brands, or specifications</span>
                  <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    type="search"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    placeholder="Search microscopes, videoscopes, chambers..."
                    className="min-h-11 w-full rounded-full border border-line bg-pill pl-10 pr-4 text-sm text-ink placeholder:text-muted focus:border-[color:var(--accent)] focus:bg-white focus:outline-none"
                  />
                </label>
                <button type="submit" className="btn !min-h-11 shrink-0 px-5 text-sm">Start</button>
              </form>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-xs text-muted">
                <span>Offices: {company.offices.join(' · ')}</span>
                <a href={company.tel} className="font-medium text-ink underline-offset-4 hover:underline">{company.phone}</a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-b border-line">
          <div className="no-scrollbar flex gap-6 overflow-x-auto" role="tablist" aria-label="Instrument divisions">
            {tabs.map(t => {
              const active = tab === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.id)}
                  className={`whitespace-nowrap border-b-2 pb-3 text-sm font-medium transition-colors ${active ? 'border-ink text-ink' : 'border-transparent text-muted hover:text-ink'}`}
                >
                  {t.label} <span className="text-muted">({t.count})</span>
                </button>
              )
            })}
          </div>
        </div>

        <nav aria-label="Quick product categories" className="mt-5 flex flex-wrap gap-2.5">
          {visibleCategories.map(c => (
            <Link
              key={`${c.division}-${c.slug}`}
              to={`/products/${c.division}/${c.slug}`}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line bg-white px-4 text-xs font-medium text-ink transition-colors hover:border-ink sm:text-sm"
            >
              <span>{c.name}</span>
              <span className="text-muted">({products.filter(p => p.division === c.division && p.category === c.slug).length})</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  )
}
