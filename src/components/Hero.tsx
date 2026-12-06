import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowDownToLine, ArrowUpRight, Crosshair, MapPin, Menu, X } from 'lucide-react'
import { MotionConfig, motion, useReducedMotion } from 'motion/react'
import { AnimatedScene } from './AnimatedScene'
import { asset, Icon, MagneticLink, useInView } from '../ui'
import { personal } from '../content/personal'

export const navigation = [['home', 'Home'], ['about', 'About'], ['expertise', 'Expertise'], ['cases', 'Case Studies'], ['business', 'Business Growth'], ['projects', 'AI & Projects'], ['experience', 'Experience'], ['contact', 'Contact']]

export function ResumeLink({ className = 'btn secondary', label = 'Download Resume' }: { className?: string; label?: string }) {
  return personal.resume ? <a className={className} href={asset(personal.resume)} download><ArrowDownToLine size={16} />{label}</a> : null
}

export function Navigation() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    let queued = 0
    const update = () => {
      cancelAnimationFrame(queued)
      queued = requestAnimationFrame(() => {
        const threshold = window.innerHeight * 0.34
        const current = [...navigation].reverse().find(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= threshold)
        setActive(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 ? 'contact' : current?.[0] || 'home')
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { cancelAnimationFrame(queued); window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  return <header className="site-header" onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus() }
  }}>
    <div className="scroll-progress" aria-hidden="true" />
    <nav className="nav-shell" aria-label="Main navigation">
      <a className="wordmark" href="#home" aria-label="Manish M home"><img width="28" height="28" src={asset('assets/mark.svg')} alt="" /><span>MANISH<span className="brand-accent">.M</span></span></a>
      <div className={`nav-menu ${open ? 'is-open' : ''}`} id="main-menu">
        {navigation.map(([key, label]) => <a key={key} href={`#${key}`} aria-current={active === key ? 'location' : undefined} onClick={() => { setOpen(false); document.getElementById(key)?.focus({ preventScroll: true }) }}>{label}</a>)}
        <ResumeLink className="btn secondary mobile-resume" />
      </div>
      <div className="nav-actions"><ResumeLink className="btn nav-resume" label="Resume" /><a className="btn nav-hire" href="#contact" onClick={() => setOpen(false)}>Hire Me <ArrowUpRight size={14} /></a><button className="menu-toggle" ref={toggle} type="button" aria-controls="main-menu" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(value => !value)}>{open ? <X /> : <Menu />}</button></div>
    </nav>
  </header>
}

export function LoadingIntro() {
  const reduced = useReducedMotion()
  const [loading, setLoading] = useState(false)
  useEffect(() => {
    if (reduced || matchMedia('(prefers-reduced-motion: reduce)').matches || document.readyState === 'complete') return
    try {
      if (sessionStorage.getItem('portfolio-visited')) return
      sessionStorage.setItem('portfolio-visited', '1')
    } catch { return }
    const finish = () => setLoading(false)
    setLoading(true)
    window.addEventListener('load', finish, { once: true })
    const safety = window.setTimeout(finish, 2000)
    return () => { window.removeEventListener('load', finish); clearTimeout(safety) }
  }, [reduced])
  return loading ? <div className="intro" aria-label="Loading portfolio" role="status"><strong>MANISH M</strong><span>INITIALISING DIGITAL GROWTH ENGINE</span><div className="intro-progress" role="progressbar" aria-label="Loading site resources" /><button type="button" onClick={() => setLoading(false)}>Skip intro</button></div> : null
}

const tags = [['target', 'Google Ads'], ['radio', 'Meta Ads'], ['activity', 'Google Analytics'], ['search', 'SEO'], ['sparkles', 'Artificial Intelligence'], ['code', 'Marketing Automation'], ['trending', 'Revenue Growth'], ['layers', 'Conversion Funnels']]

export function Hero() {
  const [ref, visible] = useInView<HTMLElement>()
  return <section id="home" className="hero" ref={ref} data-animate={visible} tabIndex={-1}>
    <div className="hero-grid" aria-hidden="true" />
    <div className="wrap hero-inner">
      <div className="hero-copy">
        <p className="eyebrow hero-kicker"><i /> HELLO, I’M</p>
        <h1>{personal.name.toUpperCase()}<span>.</span></h1>
        <MotionConfig reducedMotion="user"><div className="hero-roles">{personal.titles.map((title, index) => <motion.div key={title} initial={false} animate={{ y: [5, 0] }} transition={{ delay: index * 0.09, duration: 0.55 }}>{title}</motion.div>)}</div></MotionConfig>
        <p className="hero-description">{personal.description}</p>
        <div className="hero-actions"><MagneticLink href="#cases">Explore My Work</MagneticLink><ResumeLink /><a className="text-link hero-connect" href="#contact">Let’s Connect <ArrowUpRight size={15} /></a></div>
        <div className="hero-location"><MapPin size={15} /> {personal.location}<span className="location-separator" /> <Icon name="globe" size={15} /> India &amp; US markets</div>
      </div>
      <div className="hero-visual" onPointerMove={event => {
        if (event.pointerType !== 'mouse') return
        const box = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty('--hero-x', `${(event.clientX - box.left) / box.width * 100}%`)
        event.currentTarget.style.setProperty('--hero-y', `${(event.clientY - box.top) / box.height * 100}%`)
      }}>
        <div className="visual-legend"><span><Crosshair size={14} /> DIGITAL GROWTH ENGINE</span><span>IND <i /> USA</span></div>
        <div className="visual-frame">
          <div className="portrait-rails" aria-hidden="true" />
          <div className="portrait-frame">
            {personal.portrait && <img className="portrait" src={asset(personal.portrait)} width="512" height="286" fetchPriority="high" alt="Professional portrait of Manish M" />}
            <div className="portrait-overlay" />
            <div className="portrait-label"><span>MANISH M</span><small>Digital Performance Marketer</small></div>
          </div>
          <div className="hero-globe"><AnimatedScene kind="globe" fallback={<div className="globe-fallback"><b /><i /><span /></div>} /></div>
          <ul className="hero-tags">{tags.map(([icon, label], index) => <li key={label} className={`hero-chip chip-${index}`}><Icon name={icon} size={14} />{label}</li>)}</ul>
          <svg className="hero-path" viewBox="0 0 550 400" aria-hidden="true"><path pathLength="1" d="M20 310h48l29-35h83m190-182h66l35 32h50m-168 216h82l34-40h60" /></svg>
        </div>
      </div>
      <a className="scroll-cue" href="#performance"><span><ArrowDown size={14} /></span>Explore the portfolio</a>
    </div>
  </section>
}
