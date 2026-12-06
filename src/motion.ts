import { useEffect } from 'react'

export function usePortfolioMotion() {
  useEffect(() => {
    let disposed = false
    let cleanup: (() => void) | undefined
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const root = document.documentElement
    function initialise() {
      cleanup?.()
      cleanup = undefined
      if (reduced.matches) return
      const start = async () => {
        const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
          import('gsap'), import('gsap/ScrollTrigger'), import('lenis'),
        ])
        if (disposed || reduced.matches || cleanup) return
        gsap.registerPlugin(ScrollTrigger)
        const lenis = new Lenis({ anchors: false, smoothWheel: true })
        lenis.on('scroll', ScrollTrigger.update)
        const tick = (time: number) => lenis.raf(time * 1000)
        gsap.ticker.add(tick)
        const context = gsap.context(() => {
          gsap.to('.hero-path path', { strokeDashoffset: 0, duration: 1.5, ease: 'power2.out' })
          gsap.to('.portrait-frame', {
            yPercent: 6, ease: 'none',
            scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
          })
          for (const target of document.querySelectorAll('.section-header, .career-card')) {
            if (target.getBoundingClientRect().top < window.innerHeight) continue
            gsap.from(target, { y: 18, opacity: 0.72, duration: 0.53, ease: 'power2.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: target, start: 'top 94%', once: true } })
          }
          ScrollTrigger.create({ start: 0, end: 'max', onUpdate: trigger => {
            root.style.setProperty('--scroll-progress', String(trigger.progress))
            root.style.setProperty('--scroll-scene', String(trigger.progress))
          } })
        })
        cleanup = () => { context.revert(); gsap.ticker.remove(tick); lenis.destroy(); root.style.removeProperty('--scroll-progress'); root.style.removeProperty('--scroll-scene') }
      }
      void start().catch(console.error)
    }
    initialise()
    reduced.addEventListener('change', initialise)
    return () => { disposed = true; cleanup?.(); reduced.removeEventListener('change', initialise) }
  }, [])
}
