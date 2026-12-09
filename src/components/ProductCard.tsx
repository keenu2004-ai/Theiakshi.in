import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { brandBySlug, productPath } from '../lib/catalogue'

export default function ProductCard({ p, as: H = 'h3' }: { p: Product; as?: 'h2' | 'h3' }) {
  const path = productPath(p)
  const specs = (p.specs?.[0]?.rows ?? []).slice(0, 3).map(([k, v]) => `${k}: ${v.split('\n')[0]}`)
  const bullets = specs.length ? specs : (p.features ?? []).slice(0, 3)
  return (
    <article className="card card-hover group flex flex-col p-6" data-reveal>
      <Link to={path} className="grid aspect-[4/3] place-items-center rounded-2xl bg-stage p-6" aria-hidden tabIndex={-1}>
        <img src={p.image} alt="" loading="lazy" className="max-h-full max-w-full object-contain transition-transform duration-[600ms] group-hover:scale-[1.03]" />
      </Link>
      <div className="mt-4 flex items-center justify-between gap-2">
        <p className="eyebrow">{[brandBySlug(p.brand)?.name, p.group].filter(Boolean).join(' · ') || 'Theiakshi'}</p>
        <span className="flex items-center gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />
          <span className="h-1.5 w-1.5 rounded-full bg-line" />
        </span>
      </div>
      <H className="mt-2.5 text-xl font-semibold">
        <Link to={path} className="underline-offset-4 hover:underline">{p.name}</Link>
      </H>
      <p className="mt-2 line-clamp-2 text-sm text-muted">{p.summary}</p>
      {bullets.length > 0 && (
        <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-xs text-muted">
          {bullets.map(b => (
            <li key={b} className="flex items-start gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[color:var(--accent)]" aria-hidden="true" />
              <span className="line-clamp-1 tabular-nums">{b}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-auto flex flex-wrap gap-2 pt-6">
        <Link to={path} className="btn !min-h-10 flex-1 px-4 text-xs sm:text-sm">
          View specifications<span className="sr-only">: {p.name}</span>
        </Link>
        <Link to={`/contact?type=product&product=${encodeURIComponent(path.slice(10))}`} className="btn btn-sec !min-h-10 px-4 text-xs sm:text-sm">
          Enquire<span className="sr-only"> about {p.name}</span>
        </Link>
      </div>
    </article>
  )
}
