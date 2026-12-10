import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Seo from '../components/Seo'
import { brandList } from '../lib/catalogue'
import { clients, company, strengths } from '../data/site'

export default function About() {
  return (
    <>
      <Seo title="About Theiakshi | Industrial & Life Science Solutions" description="Learn about Theiakshi and our expertise in industrial imaging, microscopy, inspection and life science solutions." path="/about" />
      <section className="border-b border-line bg-stage"><div className="wrap py-16 lg:py-24">
        <p className="eyebrow">About us</p>
        <h1 className="mt-5 max-w-[20ch] text-4xl font-semibold leading-[1.05] lg:text-6xl">Technology delivers its greatest value with technical expertise behind it.</h1>
        <p className="mt-8 max-w-3xl text-lg text-muted">THEIAKSHI INDIA Pvt. Ltd. is a trusted provider of advanced scientific, laboratory and industrial imaging solutions, serving customers across research, academia, healthcare, manufacturing, quality assurance and industrial sectors.</p>
      </div></section>

      <section className="wrap sec grid gap-12 lg:grid-cols-2">
        <div className="space-y-5 text-lg">
          <p>We are committed to delivering world-class technologies backed by expert consultation, responsive service and comprehensive after-sales support.</p>
          <p>With offices in {company.offices.join(', ')}, we provide nationwide sales, application support, installation, training, preventive maintenance and after-sales service. Our team works closely with customers to understand their technical requirements and deliver solutions that improve productivity, precision and operational efficiency.</p>
          <p>Whether advancing scientific research, enhancing laboratory capabilities, or strengthening industrial inspection and quality assurance, we are dedicated to building long-term partnerships founded on trust, innovation and service excellence.</p>
        </div>
        <div className="grid gap-4 self-start">
          {[['Mission', 'To be a leading, trusted and reliable solution provider to our customers in Life Science and Industrial Solutions by partnering with world-leading organizations in their fields.'],
            ['Vision', 'To become a one-stop source for our customers in Life Sciences and Industrial Imaging Solutions.'],
            ['Team', 'Highly experienced and dedicated instrumentation professionals for marketing and for providing effective after-sales service support.']].map(([k, v]) => (
            <div key={k} className="card rounded-2xl p-7" data-reveal><p className="eyebrow">{k}</p><p className="mt-3">{v}</p></div>))}
        </div>
      </section>

      <section className="border-t border-line bg-stage"><div className="wrap sec">
        <p className="eyebrow">Our partners</p><h2 className="h2 mt-4 max-w-[24ch]">Authorized business partner with leading global manufacturers.</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {brandList.map(b => (
            <Link key={b.slug} to={`/brands/${b.slug}`} className="card card-hover p-6" data-reveal>
              <p className="eyebrow">{b.origin}</p><h3 className="mt-2 font-semibold">{b.name}</h3><p className="mt-3 text-sm text-muted">{b.focus}</p></Link>))}
        </div>
      </div></section>

      <section className="wrap sec grid gap-12 lg:grid-cols-2">
        <div><p className="eyebrow">Why Theiakshi</p><h2 className="h2 mt-4">Expertise you can rely on.</h2>
          <ul className="mt-8 divide-y divide-line border-y border-line">{strengths.map(s => <li key={s} className="py-3">{s}</li>)}</ul></div>
        <div><p className="eyebrow">Customers</p><h2 className="mt-4 text-2xl font-semibold">Trusted by industry and research institutions.</h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">{clients.map(c => (
            <li key={c.name} className="flex flex-col items-center justify-between gap-2.5 rounded-2xl border border-[#E5E5EA] bg-white p-4 text-center">
              <div className="flex h-14 w-full items-center justify-center rounded-xl bg-white p-1.5">
                <img src={c.logo} alt={`${c.name} logo`} className="max-h-11 w-auto max-w-full object-contain" />
              </div>
              <span className="text-xs font-medium leading-snug text-ink">{c.name}</span>
            </li>
          ))}</ul>
          <Link to="/contact" className="btn mt-8">Talk to an expert <ArrowRight size={18} /></Link></div>
      </section>
    </>
  )
}
