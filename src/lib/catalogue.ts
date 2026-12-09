import { applications, categories, divisions, products } from '../data/products'
import { brands, company } from '../data/site'
import type { Division, Product } from '../types'

export const slugify = (s: string) => s.toLowerCase().replace(/&/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const brandList = brands.map(b => ({ ...b, slug: slugify(b.name) }))
export const brandBySlug = (s?: string) => brandList.find(b => b.slug === s)
export const divisionName = (d: string) => divisions.find(x => x.slug === d)?.name ?? d
export const categoryOf = (d: string, c: string) => categories.find(x => x.division === d && x.slug === c)
export const appBySlug = (s?: string) => applications.find(a => a.slug === s)
export const productPath = (p: Product) => `/products/${p.division}/${p.category}/${p.slug}`
export const findProduct = (d?: string, c?: string, s?: string) => products.find(p => p.division === d && p.category === c && p.slug === s)
export const quoteLink = (name: string) => `${company.whatsapp}?text=${encodeURIComponent(`Hello Theiakshi, I would like a quotation for: ${name}`)}`
export const haystack = (p: Product) =>
  [p.name, p.summary, p.group, brandBySlug(p.brand)?.name, categoryOf(p.division, p.category)?.name, divisionName(p.division), ...(p.features ?? []), ...p.apps.map(a => appBySlug(a)?.name)].join(' ').toLowerCase()
export const related = (p: Product) => {
  const same = products.filter(x => x !== p && x.division === p.division && x.category === p.category)
  return [...same, ...products.filter(x => x !== p && x.division === p.division && x.category !== p.category)].slice(0, 3)
}
export type { Division }
export const staticPaths = {
  divisions: divisions.map(d => `products/${d.slug}`),
  categories: categories.map(c => `products/${c.division}/${c.slug}`),
  products: products.map(p => productPath(p).slice(1)),
  brands: brandList.map(b => `brands/${b.slug}`),
  applications: applications.map(a => `applications/${a.slug}`),
}
