import type { SpecTable as T } from '../types'

export default function SpecTable({ t }: { t: T }) {
  const n = t.columns?.length ?? 1
  return (
    <div className="card mt-8 overflow-hidden rounded-2xl p-6 sm:p-8">
      {t.title && <h3 className="text-lg font-semibold">{t.title}</h3>}
      <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label={`${t.title ?? 'Specifications'} (scrollable)`}>
        <table className="w-full min-w-[560px] border-collapse text-sm tabular-nums">
          <thead>{t.columns && (
            <tr className="border-b border-line"><th className="eyebrow py-3 pr-4 text-left font-normal">Specification</th>
              {t.columns.map(c => <th key={c} className="px-3 py-3 text-left font-mono text-[12px] font-medium text-ink">{c}</th>)}</tr>)}</thead>
          <tbody>
            {t.rows.map(([label, ...vals]) => (
              <tr key={label} className="border-t border-line align-top">
                <th scope="row" className="w-56 py-3.5 pr-4 text-left font-semibold text-ink">{label}</th>
                {vals.map((v, i) => <td key={i} colSpan={Math.max(1, Math.floor(n / vals.length))} className="whitespace-pre-line px-3 py-3.5 font-mono text-[13px] tabular-nums text-muted">{v}</td>)}
              </tr>))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
