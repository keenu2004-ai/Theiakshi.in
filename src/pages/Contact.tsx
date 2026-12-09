import { MapPin } from 'lucide-react'
import Seo from '../components/Seo'
import EnquiryForm from '../components/EnquiryForm'
import { company } from '../data/site'

const Row = ({ k, children }: { k: string; children: React.ReactNode }) => <div className="border-t border-line py-4"><dt className="eyebrow">{k}</dt><dd className="mt-2 text-[15px]">{children}</dd></div>

export default function Contact() {
  return (
    <>
      <Seo title="Contact Theiakshi | Get Expert Product Solutions" description="Contact Theiakshi for industrial imaging, microscopy, inspection, laboratory and life science product solutions." path="/contact" />
      <section className="border-b border-line bg-stage"><div className="wrap py-14 lg:py-20">
        <p className="eyebrow">Contact</p><h1 className="mt-4 max-w-[16ch] text-4xl font-semibold leading-[1.05] lg:text-6xl">Talk to an expert.</h1>
        <p className="mt-5 max-w-[56ch] text-lg text-muted">Tell us about your application. Our team will help with product selection, quotations, installation and support.</p>
      </div></section>
      <section className="wrap sec grid gap-16 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="text-2xl font-semibold">Contact details</h2>
          <dl className="mt-6">
            <Row k="Call us"><a href={company.tel} className="lnk">{company.phone}</a><br /><a href={company.tel2} className="lnk">{company.phone2}</a></Row>
            <Row k="WhatsApp"><a href={company.whatsapp} rel="noopener" className="lnk">Chat with us on WhatsApp</a></Row>
            <Row k="Office address">{company.address}</Row>
            <Row k="Correspondence address">{company.correspondence}</Row>
            <Row k="Opening hours">{company.hours}</Row>
            <Row k="Offices">{company.offices.join(' · ')}</Row>
          </dl>
          <a href={company.map} rel="noopener noreferrer" className="lnk mt-4"><MapPin size={16} /> View on Google Maps</a>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">Get a quote</h2>
          <div className="mt-6"><EnquiryForm /></div>
        </div>
      </section>
    </>
  )
}
