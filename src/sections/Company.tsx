import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle, Phone } from 'lucide-react'
import { brands, clients, company, services, strengths } from '../data/site'

export default function Company() {
  return (
    <>
      <section className="border-t border-line bg-white"><div className="wrap sec">
        <p className="eyebrow">Brands</p>
        <h2 className="h2 mt-4 max-w-[24ch]">Authorized business partner with leading global manufacturers.</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {brands.map(b => (
            <article key={b.name} className="card card-hover p-6" data-reveal>
              <div className="grid h-16 place-items-center rounded-xl bg-stage p-2"><img src={b.logo} alt={`${b.name} logo`} loading="lazy" className="max-h-full max-w-full object-contain" /></div>
              <h3 className="mt-5 text-base font-semibold">{b.name}</h3><p className="eyebrow mt-1">{b.origin}</p>
              <p className="mt-3 text-sm text-muted">{b.focus}</p>
            </article>
          ))}
        </div>
        <Link to="/brands" className="lnk mt-8">All brands <ArrowRight size={16} /></Link>
      </div></section>

      <section className="border-t border-line bg-stage"><div className="wrap sec">
        <p className="eyebrow">Service &amp; support</p>
        <h2 className="h2 mt-4 max-w-[22ch]">Support that continues after installation.</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((s, i) => (
            <div key={s.title} className="card p-7" data-reveal>
              <p className="font-mono text-sm text-muted">0{i + 1}</p><h3 className="mt-4 text-lg font-semibold">{s.title}</h3><p className="mt-2 text-sm text-muted">{s.text}</p>
            </div>
          ))}
        </div>
        <Link to="/services" className="lnk mt-8">All services <ArrowRight size={16} /></Link>
      </div></section>

      <section className="border-t border-line bg-white"><div className="wrap sec grid gap-12 lg:grid-cols-2">
        <div className="card p-8">
          <p className="eyebrow">Why Theiakshi</p>
          <h2 className="h2 mt-4">Expertise you can rely on.</h2>
          <ul className="mt-8 divide-y divide-line border-y border-line">{strengths.map(s => <li key={s} className="py-3" data-reveal>{s}</li>)}</ul>
          <p className="mt-6 text-sm text-muted">Offices in {company.offices.join(', ')}.</p>
        </div>
        <div className="card p-8">
          <p className="eyebrow">Customers</p>
          <h2 className="mt-4 text-2xl font-semibold">Trusted by industry and research institutions.</h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">{clients.map(c => (
            <li key={c.name} className="flex flex-col items-center justify-between gap-2.5 rounded-2xl border border-[#E5E5EA] bg-white p-4 text-center">
              <div className="flex h-12 w-full items-center justify-center rounded-xl bg-white p-1">
                <img src={c.logo} alt={`${c.name} logo`} className="max-h-10 w-auto max-w-full object-contain" />
              </div>
              <span className="text-xs font-medium leading-snug text-ink">{c.name}</span>
            </li>
          ))}</ul>
        </div>
      </div></section>

      <section className="border-t border-line bg-white"><div className="wrap sec flex flex-wrap items-end justify-between gap-8">
        <div><p className="eyebrow">Contact</p>
          <h2 className="h2 mt-4 max-w-[18ch]">Looking for the right solution?</h2>
          <p className="mt-4 max-w-[48ch] text-muted">Our experts are here to help you find the perfect product.</p></div>
        <div className="flex flex-wrap gap-4">
          <Link to="/contact" className="btn">Talk to an expert</Link>
          <a href={company.tel} className="btn btn-sec"><Phone size={16} /> {company.phone}</a>
          <a href={company.whatsapp} className="btn btn-sec" rel="noopener"><MessageCircle size={16} /> WhatsApp</a>
        </div>
      </div></section>
    </>
  )
}
