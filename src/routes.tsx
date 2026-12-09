import type { RouteRecord } from 'vite-react-ssg'
import RootLayout from './layouts/RootLayout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

// Every page except the homepage is a separate chunk, so a visit only downloads the code it uses.
type Paths = 'divisions' | 'categories' | 'products' | 'brands' | 'applications'
// getStaticPaths runs only at build time and imports the catalogue lazily, so the product data stays out of the main bundle.
const route = (path: string, load: () => Promise<{ default: React.ComponentType }>, paths?: Paths): RouteRecord =>
  ({ path, lazy: async () => ({ Component: (await load()).default }), ...(paths && { getStaticPaths: async () => (await import('./lib/catalogue')).staticPaths[paths] }) })
const named = (load: () => Promise<Record<string, unknown>>, key: string) => async () => ({ default: (await load())[key] as React.ComponentType })

const routes: RouteRecord[] = [{ path: '/', element: <RootLayout />, children: [
  { index: true, element: <Home /> },
  route('products', () => import('./pages/Browse')),
  route('products/:division', () => import('./pages/Browse'), 'divisions'),
  route('products/:division/:category', () => import('./pages/Browse'), 'categories'),
  route('products/:division/:category/:slug', () => import('./pages/ProductPage'), 'products'),
  route('brands', named(() => import('./pages/Brands'), 'BrandsIndex')),
  route('brands/:slug', named(() => import('./pages/Brands'), 'BrandPage'), 'brands'),
  route('applications', named(() => import('./pages/Applications'), 'ApplicationsIndex')),
  route('applications/:slug', named(() => import('./pages/Applications'), 'ApplicationPage'), 'applications'),
  route('services', () => import('./pages/Services')),
  route('about', () => import('./pages/About')),
  route('contact', () => import('./pages/Contact')),
  route('configurator', () => import('./pages/ConfiguratorRedirect')),
  { path: '404', element: <NotFound /> },
  { path: '*', element: <NotFound /> }] }]
export default routes
