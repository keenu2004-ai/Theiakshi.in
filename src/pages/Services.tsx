import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { company, services } from '../data/site'

const routes = [
  { to: '/contact?type=product', t: 'Product information', d: 'Specifications, configurations and quotations.' },
  { to: '/contact?type=service', t: 'Service and support', d: 'Installation, training, maintenance, calibration and AMC.' },
  { to: '/contact?type=application', t: 'Application advice', d: 'Guidance for your specific application.' },
]

export default function Services() {
  return (
    <>
      <Seo title="Service & Support" description="Consultation, installation, training, application support, maintenance, calibration and AMC from Theiakshi, with offices in Chennai, Pune and Delhi." path="/services" />
      <section className="border-b border-line bg-stage"><div className="wrap py-14 lg:py-20">
        <p className="eyebrow">Service &amp; support</p>
        <h1 className="mt-4 max-w-[18ch] text-4xl font-semibold leading-[1.05] lg:text-6xl">Support that continues after installation.</h1>
        <p className="mt-5 max-w-[60ch] text-lg text-muted">Nationwide sales, application support, installation, training, preventive maintenance and after-sales service, delivered from our offices in {company.offices.join(', ')}.</p>
      </div></section>
      <section className="wrap sec">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <article key={s.title} className="card card-hover p-8" data-reveal>
              <p className="font-mono text-sm text-muted">{String(i + 1).padStart(2, '0')}</p><h2 className="mt-4 text-xl font-semibold">{s.title}</h2><p className="mt-3 text-muted">{s.text}</p>
            </article>))}
        </div>
      </section>
      <section className="border-t border-line bg-stage"><div className="wrap sec">
        <p className="eyebrow">Get in touch</p><h2 className="h2 mt-4">How can we help?</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {routes.map(r => <Link key={r.to} to={r.to} className="card card-hover p-8"><h3 className="text-lg font-semibold">{r.t}</h3><p className="mt-2 text-sm text-muted">{r.d}</p><span className="lnk mt-5">Contact us</span></Link>)}
        </div>
      </div></section>
    </>
  )
}
