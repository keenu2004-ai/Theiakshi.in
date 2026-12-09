import { useEffect } from 'react'
import { Head } from 'vite-react-ssg'
import { CONFIGURATOR_URL } from '../data/site'

export default function ConfiguratorRedirect() {
  useEffect(() => {
    window.location.replace(CONFIGURATOR_URL)
  }, [])

  return (
    <>
      <Head>
        <title>Redirecting to Optical Configurator | Theiakshi</title>
        <meta name="description" content="Redirecting to the THEIAKSHI INDIA Optical System & Application Configurator." />
        <meta name="robots" content="noindex" />
        <meta httpEquiv="refresh" content={`0;url=${CONFIGURATOR_URL}`} />
      </Head>
      <section className="wrap sec text-center">
        <h1 className="text-3xl font-semibold text-ink">Redirecting to Optical Configurator…</h1>
        <p className="mt-4 text-muted">
          If you are not redirected automatically,{' '}
          <a href={CONFIGURATOR_URL} className="lnk">
            open {CONFIGURATOR_URL}
          </a>
          .
        </p>
      </section>
    </>
  )
}
