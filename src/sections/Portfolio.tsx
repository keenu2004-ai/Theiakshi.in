import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { applications, portfolio } from '../data/site'

const highlights: Record<string, string> = {
  'See inside samples': 'Infinity-corrected Leica optics up to 1,000× with LED Koehler illumination.',
  'Grow under control': '120 L to 410 L five-side dimmable LED chambers with programmable cycles.',
  'Inspect without dismantling': '1.2–8.4 mm IP67 probes, 360° articulation & 3D metrology.',
  'Test metals non-destructively': 'ASTM A956 Leeb & ASTM A1038 UCI 360° portable hardness testing.',
}

export default function Portfolio() {
  return (
    <>
      <section className="bg-white"><div className="wrap py-12 lg:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow" data-reveal>Products &amp; solutions</p>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.08] lg:text-4xl" data-reveal>
              The latest. <span className="text-muted">Where the eye can’t reach.</span>
            </h2>
          </div>
          <Link to="/products" className="lnk text-sm">Browse all 21 instruments <ArrowRight size={15} /></Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {portfolio.map(p => (
            <article key={p.title} className="card card-hover flex flex-col p-6 sm:p-7" data-reveal>
              <p className="eyebrow">{p.area}</p>
              <h3 className="mt-2 text-xl font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{highlights[p.title] ?? p.alt}</p>
              <div className="mt-6 grid aspect-[4/3] place-items-center rounded-2xl bg-stage p-5">
                <img src={p.img} alt={p.alt} loading="lazy" className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-[1.03]" />
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                <Link to={p.to} className="inline-flex items-center gap-0.5 text-sm font-medium text-[color:var(--accent-ink)] underline-offset-4 hover:underline">
                  Explore specs <ChevronRight size={15} />
                </Link>
                <Link to="/contact" className="btn btn-sec !min-h-9 px-4 text-xs sm:text-sm">Request quote</Link>
              </div>
            </article>
          ))}
        </div>
      </div></section>

      <section className="border-t border-line bg-stage"><div className="wrap sec">
        <p className="eyebrow">Applications</p>
        <h2 className="h2 mt-4">Explore by application. <span className="text-muted">Built for industry and research.</span></h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {applications.map(a => (
            <div key={a.title} className="card card-hover p-8" data-reveal>
              <p className="eyebrow">{a.area}</p>
              <h3 className="mt-3 text-xl font-semibold">{a.title}</h3>
              <Link to="/applications" className="lnk mt-6">Read more <ArrowRight size={16} /></Link>
            </div>
          ))}
        </div>
      </div></section>
    </>
  )
}
