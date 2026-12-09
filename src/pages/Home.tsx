import Seo from '../components/Seo'
import Hero from '../sections/Hero'
import Portfolio from '../sections/Portfolio'
import Company from '../sections/Company'
import { Head } from 'vite-react-ssg'
import { company } from '../data/site'

const ld = { '@context': 'https://schema.org', '@type': 'Organization', name: company.name, url: 'https://theiakshi.com',
  telephone: company.phone, address: { '@type': 'PostalAddress', streetAddress: company.address, addressLocality: 'New Delhi', addressCountry: 'IN' } }

export default function Home() {
  return (
    <>
      <Seo title="THEIAKSHI INDIA Pvt. Ltd. | Imaging & Life Science" description="Explore advanced industrial imaging, microscopy, inspection, laboratory and life science solutions from THEIAKSHI INDIA Pvt. Ltd." />
      <Head><script type="application/ld+json">{JSON.stringify(ld)}</script></Head>
      <Hero /><Portfolio /><Company />
    </>
  )
}
