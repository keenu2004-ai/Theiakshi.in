import { Link } from 'react-router-dom'
import { company, nav, productMenu } from '../data/site'
import TeLogo from './TeLogo'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-stage text-ink">
      <div className="wrap grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="flex items-center gap-2.5 text-ink">
            <TeLogo className="h-6 w-6 shrink-0" />
            <span className="flex flex-wrap items-baseline gap-x-1.5">
              <span className="text-[14px] font-semibold tracking-[.16em] text-ink">THEIAKSHI INDIA</span>{' '}
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#6E6E73]">Pvt. Ltd.</span>
            </span>
          </p>
          <p className="mt-3 text-sm font-medium text-ink">Price is what you pay, Value is what you get.</p>
          <p className="mt-2 text-sm text-muted">Empowering research, inspection and exploration with cutting-edge imaging.</p>
        </div>
        <div><p className="eyebrow">Products</p>
          <ul className="mt-4 space-y-2 text-sm">{productMenu.map(g => <li key={g.title}><Link to={g.to} className="hover:underline">{g.title}</Link></li>)}</ul></div>
        <div><p className="eyebrow">Company</p>
          <ul className="mt-4 space-y-2 text-sm">{nav.map(n => <li key={n.to}><Link to={n.to} className="hover:underline">{n.label}</Link></li>)}</ul></div>
        <div><p className="eyebrow">Contact</p>
          <address className="mt-4 space-y-2 text-sm not-italic">
            <p>{company.address}</p>
            <p><a href={company.tel} className="hover:underline">{company.phone}</a></p>
            <p><a href={company.tel2} className="hover:underline">{company.phone2}</a></p>
            <p><a href={company.whatsapp} className="hover:underline" rel="noopener">WhatsApp</a></p>
            <p className="text-muted">{company.hours}</p>
          </address></div>
      </div>
      <div className="border-t border-[color:var(--band-line)]"><div className="wrap flex flex-wrap justify-between gap-2 py-6 text-xs text-muted">
        <p>© 2026 {company.name}. All rights reserved.</p><p>Offices: {company.offices.join(' · ')}</p></div></div>
    </footer>
  )
}
