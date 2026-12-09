import { FormEvent, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { company } from '../data/site'
import { products } from '../data/products'
import { divisionName, productPath } from '../lib/catalogue'

const TYPES = [{ v: 'product', l: 'Product information' }, { v: 'service', l: 'Service and support' }, { v: 'application', l: 'Application advice' }]
/** Set VITE_FORM_ENDPOINT to a form-handling URL to post enquiries there; otherwise the form opens a prefilled WhatsApp message. */
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT as string | undefined
const field = 'min-h-12 w-full rounded-xl border border-line bg-pill px-3.5 text-base text-ink focus:border-[color:var(--accent)] focus:bg-white focus:outline-none'
type State = 'idle' | 'sending' | 'sent' | 'wa' | 'error'

export default function EnquiryForm() {
  const [sp] = useSearchParams()
  const [type, setType] = useState('product'), [product, setProduct] = useState('')
  const [errs, setErrs] = useState<Record<string, string>>({})
  const [state, setState] = useState<State>('idle')
  useEffect(() => {
    const t = sp.get('type'); if (t && TYPES.some(x => x.v === t)) setType(t)
    const p = sp.get('product'); if (p && products.some(x => productPath(x) === '/products/' + p)) setProduct(p)
  }, [sp])

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    if (f.get('website')) return // honeypot: real visitors never fill this
    const v = (k: string) => String(f.get(k) ?? '').trim()
    const er: Record<string, string> = {}
    if (!v('name')) er.name = 'Please enter your name.'
    if (!v('phone') && !v('email')) er.contact = 'Please give a phone number or an email address.'
    if (v('email') && !/^\S+@\S+\.\S+$/.test(v('email'))) er.email = 'Enter a complete email address.'
    if (!v('message')) er.message = 'Please tell us what you need.'
    setErrs(er); if (Object.keys(er).length) return
    const prod = products.find(x => productPath(x) === '/products/' + product)
    const data = { type: TYPES.find(t => t.v === type)?.l, product: prod?.name ?? '', name: v('name'), phone: v('phone'), email: v('email'), message: v('message') }
    if (ENDPOINT) {
      setState('sending')
      try { const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) }); setState(r.ok ? 'sent' : 'error') }
      catch { setState('error') }
    } else {
      const text = [`Enquiry: ${data.type}`, ...(data.product ? [`Product: ${data.product}`] : []), `Name: ${data.name}`, ...(data.phone ? [`Phone: ${data.phone}`] : []), ...(data.email ? [`Email: ${data.email}`] : []), '', data.message].join('\n')
      window.open(`${company.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener'); setState('wa')
    }
  }

  if (state === 'sent' || state === 'wa') return (
    <div className="card p-8" role="status">
      <h2 className="text-2xl font-semibold">{state === 'sent' ? 'Thank you. Your enquiry has been sent.' : 'Your enquiry is ready in WhatsApp.'}</h2>
      <p className="mt-3 text-muted">{state === 'sent' ? 'Our team will get back to you shortly.' : 'Send the message in the WhatsApp window to reach our team. If it did not open, call us on '}{state === 'wa' && <a href={company.tel} className="text-ink underline">{company.phone}</a>}{state === 'wa' && '.'}</p>
      <button className="btn btn-sec mt-6" onClick={() => setState('idle')}>Send another enquiry</button>
    </div>)

  const err = (k: string) => errs[k] ? <span id={`e-${k}`} className="font-normal text-[#B3261E]">{errs[k]}</span> : null
  const aria = (k: string) => ({ 'aria-invalid': !!errs[k], 'aria-describedby': errs[k] ? `e-${k}` : undefined })
  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">Enquiry type
          <select className={field} value={type} onChange={e => setType(e.target.value)}>{TYPES.map(t => <option key={t.v} value={t.v}>{t.l}</option>)}</select></label>
        <label className="grid gap-2 text-sm font-medium">Product (optional)
          <select className={field} value={product} onChange={e => setProduct(e.target.value)}><option value="">Not sure yet</option>
            {products.map(p => <option key={productPath(p)} value={productPath(p).slice(10)}>{p.name} ({divisionName(p.division)})</option>)}</select></label>
      </div>
      <label className="grid gap-2 text-sm font-medium">Name<input name="name" autoComplete="name" className={field} {...aria('name')} />{err('name')}</label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">Phone<input name="phone" type="tel" autoComplete="tel" className={field} {...aria('contact')} /></label>
        <label className="grid gap-2 text-sm font-medium">Email<input name="email" type="email" autoComplete="email" className={field} {...aria('email')} />{err('email')}</label>
      </div>
      {err('contact')}
      <label className="grid gap-2 text-sm font-medium">Message<textarea name="message" rows={5} className={field + ' py-3'} {...aria('message')} />{err('message')}</label>
      <div aria-hidden="true" className="absolute -left-[9999px]"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div><button type="submit" className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : ENDPOINT ? 'Send enquiry' : 'Send via WhatsApp'}</button></div>
      {state === 'error' && <p role="alert" className="text-[#B3261E]">Something went wrong. Please call us on {company.phone} or try again.</p>}
      {!ENDPOINT && <p className="text-xs text-muted">Your enquiry opens in WhatsApp so you can review it before sending.</p>}
    </form>
  )
}
