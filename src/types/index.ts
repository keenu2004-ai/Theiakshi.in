export type Division = 'industrial' | 'life-science'
/** rows: [label, ...values]. One value spans all columns; two values on four columns span two each. '\n' = line break. */
export interface SpecTable { title?: string; columns?: string[]; rows: string[][] }
export interface Product {
  slug: string; name: string; division: Division; category: string; brand?: string; group?: string
  summary: string; description?: string; features?: string[]; applications?: string[]; accessories?: string[]
  sections?: { title: string; items: string[] }[]; specs?: SpecTable[]; notes?: string[]
  image: string; datasheet?: string; sourceUrl?: string; apps: string[]; legacy: string
  /** true when only category-level information is verified for this model */
  pending?: boolean
}
export interface Category { slug: string; division: Division; name: string; summary: string; image: string; highlights?: string[] }
export interface Application { slug: string; name: string; division: Division; summary: string }
