import { ChevronRight } from 'lucide-react'
import { getConfiguratorUrl } from '../data/site'

type ConfiguratorSpotlightProps = {
  variant?: 'hero' | 'inline'
  model?: string
  department?: string
  className?: string
}

const CAPABILITIES = [
  '3-Step Guided Helper',
  'Rayleigh Resolution & Clearance Check',
  'Objective, Camera & C-Mount Pairing',
  'Pin-to-Compare & Tender Spec PDF',
]

function ReticleIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4" strokeLinecap="round" />
    </svg>
  )
}

function MicroscopeVisualStage() {
  return (
    <div className="flex items-center justify-center rounded-2xl border border-[#E5E5EA] bg-[#F8F9FA] p-6 sm:p-7">
      <img
        src="/images/microscope-dm500.png"
        alt="Leica DM500 Optical Microscope System"
        className="h-52 w-auto max-w-full object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.08)]"
      />
    </div>
  )
}

export default function ConfiguratorSpotlight({
  variant = 'hero',
  model,
  department,
  className = '',
}: ConfiguratorSpotlightProps) {
  const href = getConfiguratorUrl({ model, department })

  if (variant === 'inline') {
    return (
      <div
        className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-2xl border border-[#E5E5EA] bg-[#F8F9FA] px-4 py-3 text-sm ${className}`}
      >
        <div className="flex items-center gap-2.5 text-[#6E6E73]">
          <ReticleIcon className="h-4 w-4 shrink-0 text-[#0066CC]" />
          <span>New to microscope optics or comparing models? Answer 3 questions</span>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 font-semibold text-[#0066CC] underline-offset-4 hover:underline"
        >
          <span>Open Optical System &amp; Application Configurator</span>
          <ChevronRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      </div>
    )
  }

  return (
    <aside
      aria-label="Optical System and Application Configurator"
      className={`rounded-[28px] border border-[#D2D2D7] bg-white p-6 shadow-[0_8px_30px_rgba(0,113,227,0.08)] sm:p-8 lg:p-10 ${className}`}
    >
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_280px]">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-[#0066CC]">
            Interactive Optical Configurator · 34 Leica Systems · 28 Applications
          </span>

          <h2 className="mt-4 text-2xl font-semibold leading-[1.12] tracking-[-0.03em] text-[#1D1D1F] sm:text-3xl lg:text-4xl">
            Not sure which microscope fits your sample?{' '}
            <span className="text-[#6E6E73]">Configure your Leica optical setup in 3 steps.</span>
          </h2>

          <ul className="mt-5 flex flex-wrap gap-2">
            {CAPABILITIES.map(item => (
              <li
                key={item}
                className="inline-flex items-center rounded-full border border-[#E5E5EA] bg-[#F8F9FA] px-3 py-1 text-xs font-medium text-[#1D1D1F]"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#0071E3] px-7 py-3.5 text-base font-medium text-white shadow-sm transition-colors duration-200 hover:bg-[#0077ED]"
            >
              <ReticleIcon className="h-5 w-5 shrink-0" />
              <span>Launch Optical System &amp; Application Configurator</span>
              <ChevronRight size={18} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <MicroscopeVisualStage />
      </div>
    </aside>
  )
}
