import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
export default function NotFound() {
  return (
    <section className="wrap sec min-h-[60vh]">
      <Seo title="Page not found" description="This page could not be found." noindex />
      <p className="eyebrow">404</p><h1 className="mt-4 text-4xl font-semibold lg:text-6xl">Page not found</h1>
      <p className="mt-6 max-w-[52ch] text-muted">The page you are looking for does not exist or has moved.</p>
      <div className="mt-8 flex gap-4"><Link to="/products" className="btn">Browse products</Link><Link to="/" className="btn btn-sec">Home</Link></div>
    </section>
  )
}
