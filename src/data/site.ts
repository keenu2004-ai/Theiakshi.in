export const SITE_URL = (
  (typeof import.meta !== 'undefined' && import.meta.env
    ? (import.meta.env.VITE_SITE_URL as string | undefined)
    : undefined) ||
  (typeof process !== 'undefined' ? process.env.VITE_SITE_URL : undefined) ||
  'https://theiakshi.in'
).replace(/\/$/, '')

export const CONFIGURATOR_URL =
  (typeof import.meta !== 'undefined' && import.meta.env
    ? (import.meta.env.VITE_CONFIGURATOR_URL as string | undefined)
    : undefined) ||
  (typeof process !== 'undefined' ? process.env.VITE_CONFIGURATOR_URL : undefined) ||
  'https://configurator.theiakshi.in'

export function getConfiguratorUrl(params?: { model?: string; department?: string }) {
  const base = CONFIGURATOR_URL.trim() || 'https://configurator.theiakshi.in'
  const sp = new URLSearchParams()
  if (params?.model) sp.set('model', params.model)
  if (params?.department) sp.set('department', params.department)
  const qs = sp.toString()
  if (!qs) return base
  return `${base}${base.includes('?') ? '&' : '?'}${qs}`
}

export const company = {
  name: 'THEIAKSHI INDIA Pvt. Ltd.', phone: '09990333838', tel: 'tel:09990333838', phone2: '09873342423', tel2: 'tel:09873342423',
  whatsapp: 'https://wa.me/919990333838',
  address: '1st Floor, WZ-911, Naraina Village, Opposite Pillar No. 9A, Ring Road, New Delhi-110028',
  correspondence: '1st Floor, WZ-146, Naraina Village, New Delhi-110028',
  hours: 'Mon–Sat: 9:00 AM – 6:00 PM', map: 'https://maps.app.goo.gl/YYxA9953ndapwtkRA',
  offices: ['Chennai', 'Pune', 'Delhi'],
}
export const nav = [
  { label: 'Applications', to: '/applications' }, { label: 'Brands', to: '/brands' },
  { label: 'Services', to: '/services' }, { label: 'About', to: '/about' }, { label: 'Contact', to: '/contact' },
]
export const productMenu = [
  { title: 'Industrial', to: '/products/industrial', items: [
    { label: 'Videoscopes and borescopes', to: '/products/industrial/videoscopes' }, { label: 'Pipe inspection systems', to: '/products/industrial/pipe-inspection' },
    { label: 'Industrial microscopes', to: '/products/industrial/microscopes' }, { label: 'Portable hardness testers', to: '/products/industrial/hardness-testers' },
    { label: '3D scanners & vision systems', to: '/products/industrial/metrology' }] },
  { title: 'Life Science', to: '/products/life-science', items: [
    { label: 'Microscopes', to: '/products/life-science/microscopes' }, { label: 'Plant growth chambers', to: '/products/life-science/plant-growth-chambers' },
    { label: 'Laboratory equipment', to: '/products/life-science/laboratory-equipment' }] },
]
export const portfolio = [
  { title: 'See inside samples', area: 'Life Science · Microscopes', to: '/products/life-science/microscopes', img: '/images/products/upright-microscope.webp', alt: 'Upright laboratory microscope' },
  { title: 'Grow under control', area: 'Life Science · Plant growth chambers', to: '/products/life-science/plant-growth-chambers', img: '/images/products/plant-growth-chamber.webp', alt: 'Plant growth chamber' },
  { title: 'Inspect without dismantling', area: 'Industrial · Videoscopes and borescopes', to: '/products/industrial/videoscopes', img: '/images/products/3d-measurement-borescope.webp', alt: 'Industrial 3D measurement borescope' },
  { title: 'Test metals non-destructively', area: 'Industrial · Portable hardness testers', to: '/products/industrial/hardness-testers', img: '/images/products/portable-hardness-tester.webp', alt: 'Portable hardness tester' },
]
export const applications = [
  { title: 'Plant cell and tissue culture', area: 'Life Science' },
  { title: 'Internal inspection of confined spaces', area: 'Industrial' },
  { title: 'Non-destructive testing of metals', area: 'Industrial' },
]
export const brands = [
  { name: 'Leica Microsystems', origin: 'Germany', focus: 'Microscopes for life sciences, materials science, industrial inspection and research.', logo: '/images/brands/leica-microsystems.webp' },
  { name: 'Yateks', origin: 'PRC', focus: 'Industrial videoscopes for non-destructive testing, maintenance and remote visual inspection.', logo: '/images/brands/yateks.webp' },
  { name: 'Jinuosh', origin: 'PRC', focus: 'Handheld blue-laser 3D scanners and automated vision measuring systems for industrial dimensional metrology.', logo: '/images/brands/jinuosh.png' },
  { name: 'Magnafield', origin: 'India', focus: 'Portable hardness testers for non-destructive testing of metals.', logo: '/images/brands/magnafield.webp' },
  { name: 'Nippon Medical & Chemical Instruments', origin: 'Japan', focus: 'Precision growth chambers and plant microtomes for agricultural, botanical and life science research.', logo: '/images/brands/nk-system.webp' },
  { name: 'ASONE', origin: 'Japan', focus: 'Laboratory equipment and scientific instruments for research, education and industry.', logo: '/images/brands/asone.webp' },
]
export const services = [
  { title: 'Consultation & Product Selection', text: 'Help understanding your technical requirements and choosing the right solution.' },
  { title: 'Installation & Training', text: 'On-site installation and product training.' },
  { title: 'Application Support', text: 'Expert guidance for your specific applications.' },
  { title: 'Maintenance & Calibration', text: 'Ensuring accuracy and long-term performance.' },
  { title: 'AMC & Annual Maintenance', text: 'Maintenance plans for ongoing peace of mind.' },
]
export const strengths = ['Authorized partner for world-leading brands', 'Wide range of products', 'Application expertise', 'After-sales support', 'Pan India presence']
export const clients = [
  { name: 'Tenneco', sector: 'Automotive', logo: '/images/clients/tenneco.png' },
  { name: 'Alstom', sector: 'Rail & Mobility', logo: '/images/clients/alstom.png' },
  { name: 'Suzuki', sector: 'Automotive', logo: '/images/clients/suzuki.png' },
  { name: 'Cummins', sector: 'Power & Engines', logo: '/images/clients/cummins.png' },
  { name: 'Larsen & Toubro', sector: 'Heavy Engineering', logo: '/images/clients/larsen-and-toubro.jpg' },
  { name: 'Tristone', sector: 'Thermal & Flow Systems', logo: '/images/clients/tristone.jpg' },
  { name: 'Jagdev Engineering Solution Pvt. Ltd.', sector: 'Precision Engineering', logo: '/images/clients/jagdev-engineering.jpg' },
  { name: 'AIIMS RPC', sector: 'Medical Research', logo: '/images/clients/aiims-rpc.jpg' },
  { name: 'IIT Ropar', sector: 'Research Institute', logo: '/images/clients/iit-ropar.png' },
  { name: 'Central University of Punjab', sector: 'University Research', logo: '/images/clients/central-university-of-punjab.jpg' },
  { name: 'IVRI', sector: 'Veterinary Research', logo: '/images/clients/ivri.jpg' },
  { name: 'CK Birla Hospitals | RBH Jaipur', sector: 'Healthcare', logo: '/images/clients/ck-birla-rbh-jaipur.jpg' },
] as const
