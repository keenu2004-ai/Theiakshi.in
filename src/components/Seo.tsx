import { Head } from 'vite-react-ssg'
import { SITE } from '../lib/site'
export default function Seo({ title, description, path = '/', noindex = false }: { title: string; description: string; path?: string; noindex?: boolean }) {
  const t = title.includes('Theiakshi') || title.includes('THEIAKSHI') ? title : `${title} | Theiakshi`
  const d = description.length > 160 ? description.slice(0, 157).replace(/\s+\S*$/, '') + '…' : description
  return (
    <Head>
      <title>{t}</title><meta name="description" content={d} />
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={SITE + (path === '/' ? '/' : path)} />}
      <meta property="og:title" content={t} /><meta property="og:description" content={d} />
      <meta property="og:type" content="website" /><meta property="og:url" content={SITE + (path === '/' ? '/' : path)} /><meta property="og:site_name" content="THEIAKSHI INDIA Pvt. Ltd." />
      <meta name="twitter:card" content="summary" />
    </Head>
  )
}
