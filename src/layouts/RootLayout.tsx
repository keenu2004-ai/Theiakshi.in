import { AnimatePresence, LazyMotion, domAnimation, m } from 'framer-motion'
import { useLocation, useOutlet } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useLenis, useReveal } from '../hooks/motion'

export default function RootLayout() {
  const { pathname } = useLocation()
  const outlet = useOutlet()
  useLenis(); useReveal()
  return (
    <LazyMotion features={domAnimation} strict>
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-paper focus:p-3">Skip to content</a>
      <Header />
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
        <m.main key={pathname} id="content" tabIndex={-1} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>{outlet}</m.main>
      </AnimatePresence>
      <Footer />
    </LazyMotion>
  )
}
