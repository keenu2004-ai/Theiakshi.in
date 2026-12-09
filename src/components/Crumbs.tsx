import { Link } from 'react-router-dom'
export default function Crumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="font-mono text-[12px] uppercase tracking-[.1em] text-muted">
      <ol className="flex flex-wrap gap-2">
        {items.map((i, k) => <li key={i.label} className="flex gap-2">{k > 0 && <span aria-hidden>/</span>}
          {i.to ? <Link to={i.to} className="hover:text-ink hover:underline">{i.label}</Link> : <span aria-current="page" className="text-ink">{i.label}</span>}</li>)}
      </ol>
    </nav>
  )
}
