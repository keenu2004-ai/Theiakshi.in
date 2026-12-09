import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { company, nav, productMenu } from '../data/site'
import TeLogo from './TeLogo'

export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [mega, setMega] = useState(false)
  useEffect(() => { setOpen(false); setMega(false) }, [pathname])
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMega(false); setOpen(false) } }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [])
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white" onMouseLeave={() => setMega(false)}>
      <div className="wrap flex h-16 items-center gap-6">
        <Link to="/" className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-ink" aria-label="THEIAKSHI INDIA Pvt. Ltd. home">
          <TeLogo className="h-7 w-7 shrink-0" />
          <span className="flex items-baseline gap-1.5">
            <span className="text-[13px] font-semibold tracking-[.16em] text-ink sm:text-[14px]">THEIAKSHI INDIA</span>{' '}
            <span className="text-[10px] font-medium uppercase tracking-wider text-[#6E6E73] sm:text-[11px]">Pvt. Ltd.</span>
          </span>
        </Link>
        <nav aria-label="Primary" className="ml-auto hidden items-center gap-6 text-sm lg:flex">
          <button className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink" aria-expanded={mega} aria-controls="mega" onMouseEnter={() => setMega(true)} onClick={() => setMega(!mega)}>
            Products <ChevronDown size={14} />
          </button>
          {nav.map(n => (
            <NavLink key={n.to} to={n.to}
              className={({ isActive }) => isActive ? 'font-medium text-ink underline decoration-2 decoration-[color:var(--accent)] underline-offset-8' : 'text-muted transition-colors hover:text-ink'}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/contact" className="btn !min-h-9 shrink-0 whitespace-nowrap px-4 text-xs max-lg:ml-auto max-lg:hidden sm:text-sm">Request a quote</Link>
        <button className="ml-auto lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <div className="hidden border-t border-line bg-stage py-1.5 text-center text-[11px] text-muted sm:block">
        Price is what you pay, Value is what you get.
      </div>
      <AnimatePresence>
        {mega && (
          <m.div id="mega" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.1, 1] }} className="absolute inset-x-0 top-full border-b border-line bg-white shadow-[0_12px_32px_rgba(0,0,0,0.06)] max-lg:hidden">
            <div className="wrap grid grid-cols-3 gap-10 py-10">
              {productMenu.map(g => (
                <div key={g.title}>
                  <Link to={g.to} className="eyebrow hover:text-ink hover:underline">{g.title}</Link>
                  <ul className="mt-4 space-y-2">{g.items.map(i => <li key={i.to}><Link to={i.to} className="text-[15px] text-ink underline-offset-4 hover:underline">{i.label}</Link></li>)}</ul>
                </div>
              ))}
              <div>
                <p className="eyebrow">Need help choosing?</p>
                <p className="mt-4 text-[15px] text-muted">Talk to our team about product selection and your application.</p>
                <Link to="/contact" className="lnk mt-4">Find an expert <ArrowRight size={16} /></Link>
                <Link to="/products" className="lnk mt-3 block">Browse all products</Link>
              </div>
            </div>
          </m.div>
        )}
        {open && (
          <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-white px-6 py-4 lg:hidden">
            <Link to="/products" className="flex min-h-14 items-center border-b border-line text-lg font-medium">All products</Link>
            {productMenu.map(g => (
              <div key={g.title} className="border-b border-line py-4">
                <Link to={g.to} className="eyebrow">{g.title}</Link>
                {g.items.map(i => <Link key={i.to} to={i.to} className="flex min-h-12 items-center text-lg">{i.label}</Link>)}
              </div>
            ))}
            {nav.map(n => <Link key={n.to} to={n.to} className="flex min-h-14 items-center border-b border-line text-lg">{n.label}</Link>)}
            <a href={company.tel} className="btn btn-sec mt-6 w-full justify-center">Call {company.phone}</a>
            <Link to="/contact" className="btn mt-3 w-full justify-center">Request a quote</Link>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
