import { useEffect } from 'react'
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const idle = (fn: () => void) => { const ric = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback; return ric ? ric(fn) : window.setTimeout(fn, 800) }

/** Smooth scroll on fine-pointer desktops only; Lenis is loaded after first paint and skipped for reduced motion and touch. */
export function useLenis() {
  useEffect(() => {
    if (reduced() || window.matchMedia('(pointer: coarse)').matches) return
    let stop = () => {}, dead = false
    idle(() => import('lenis').then(({ default: Lenis }) => {
      if (dead) return
      const lenis = new Lenis(); let id = 0
      const raf = (t: number) => { lenis.raf(t); id = requestAnimationFrame(raf) }
      id = requestAnimationFrame(raf); stop = () => { cancelAnimationFrame(id); lenis.destroy() }
    }))
    return () => { dead = true; stop() }
  }, [])
}

/** Fades up [data-reveal] elements once as they enter the viewport (CSS transition; picks up elements added by route changes). */
export function useReveal() {
  useEffect(() => {
    const all = () => document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-seen])')
    if (reduced() || !('IntersectionObserver' in window)) { all().forEach(e => e.classList.add('in')); return }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { (e.target as HTMLElement).classList.add('in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
    const scan = () => all().forEach((e, i) => { e.dataset.seen = '1'; e.style.transitionDelay = `${(i % 3) * 60}ms`; io.observe(e) })
    scan(); const mo = new MutationObserver(scan); mo.observe(document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [])
}
